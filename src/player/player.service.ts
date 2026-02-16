import { BadRequestException, Injectable, NotFoundException, ServiceUnavailableException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { error } from "console";
import { Model } from "mongoose";
import { Player_MODEL, PlayerDocument } from "src/schemas/player.schema";
import { Team_MODEL, TeamDocument } from "src/schemas/team.schema";
import { CreatePlayerDto } from "./dto/create-player.dto";


@Injectable()
export class PlayerService {
    constructor(@InjectModel(Player_MODEL) private readonly playerModel: Model<PlayerDocument>,
        @InjectModel(Team_MODEL) private readonly teamModel: Model<TeamDocument>) { }


    async create(createPlayerDto: CreatePlayerDto) {
        try {
            const player = await this.playerModel.create(createPlayerDto);
            return player;
        } catch (err) {
            if (error.name === "ValidationError") {
                throw new BadRequestException(err.errors);
            }
            throw new ServiceUnavailableException();

        }
    }

    async findAll(name?: string, page?: string, limit?: string, sort?: string, minAge?: string, maxAge?: string) {

        const filter: any = {};

        if (name) {
            filter.name = { $regex: name, $options: "i" };
        }

        if(minAge){
             filter.age = { ...filter.age, $gt : Number(minAge)}
        }

        if(maxAge){
            filter.age = {...filter.age, $lt : Number(maxAge)}
        }

     
        const pageNumber = Number(page) || 1;
        const limitNumber = Number(limit) || 5;
        const skip = (pageNumber - 1) * limitNumber;

        const sortOption: any = {};

        if (sort) {
            sortOption[sort.replace("-", "")] = sort.startsWith("-") ? -1 : 1;
        }

        const data = await this.playerModel
            .find(filter)
            .populate("teamId","name city coach")
            .sort(sortOption)
            .skip(skip)
            .limit(limitNumber);

        const total = await this.playerModel.countDocuments(filter);

        return {
            data,
            total,
            page: page,
            limit: limit
        }


    }

    async findOne(id: string) {
        const player = await this.playerModel.findById(id);
        if (!player) {
            throw new NotFoundException("Player not found");
        }
        return player
    }

    async update(id: string, updatePlayerDto: any) {
        const updatePlayer = await this.playerModel.findByIdAndUpdate(id, updatePlayerDto, { new: true });

        if (!updatePlayer) {
            throw new NotFoundException("Player not found")
        }

        return updatePlayer;
    }

    async remove(id: string) {
        const deletedPlayer = await this.playerModel.findByIdAndDelete(id);

        if (!deletedPlayer) {
            throw new NotFoundException("Player not found");
        }

        return {
            _id: id
        }
    }

    async assignTeam(playerId: string, teamId: string) {
        const team = await this.teamModel.findById(teamId);
        if (!team) {
            throw new NotFoundException("Team not found");
        }

        const player = await this.playerModel.findById(playerId);
        if (!player) {
            throw new NotFoundException("Player not found");
        }

        player.teamId = team._id;
        await player.save();

        return player;
    }

    async getTopScorer(){
        const result = await this.playerModel.aggregate([
            {
                $sort : {totalRuns : -1}
            },
            {
                $limit : 1
            }
        ])
        return result[0]
    }

    async getTopWicketTacker(){
        const result = await this.playerModel.aggregate([
            {
                $sort : {totalWickets : -1}
            },
            {
                $limit : 1
            }
        ])
        return result[0]
    }

    async getMostmactchesPlayed(){
        const result = await this.playerModel.aggregate([
            {
                $sort : {matchesPlayed : -1}
            },
            {
                $limit : 1
            }
        ]) 
        return result[0]
    }

    async getLessScore(){
        const result = await this.playerModel.aggregate([
            {
                $sort : {totalRuns : 1}
            },
            {
                $limit : 1
            }
        ])
        return result[0]
    }

    async getLessWicketTacker(){
        const result = await this.playerModel.aggregate([
            {
                $sort : {totalWickets : 1}
            },
            {
                $limit : 1
            }
        ])

        return result[0]
    }

    async getLessmatchesPlayed(){
        const result = await this.playerModel.aggregate([
            {
                $sort : {matchesPlayed : 1}
            },
            {
                $limit : 1
            }
        ])
        return result[0]
    }
}