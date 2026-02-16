import { BadRequestException, Injectable, NotFoundException, ServiceUnavailableException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { addAbortListener } from "events";
import { Model } from "mongoose";
import { Player_MODEL, PlayerDocument } from "src/schemas/player.schema";
import { Team_MODEL, TeamDocument } from "src/schemas/team.schema";



@Injectable()
export class TeamService {
    constructor(@InjectModel(Team_MODEL) private readonly teamModel: Model<TeamDocument>,
        @InjectModel(Player_MODEL) private readonly playerModel: Model<PlayerDocument>
    ) { }


    async getLessPoint(){
        const result = await this.teamModel.aggregate([
            {
                $sort : {point : 1}
            },
            {
                $limit : 1
            }
        ])


        return result[0]
    }

    async getLessmatchesLost(){
        const result = await this.teamModel.aggregate([
            {
                $sort : {matchesLost : 1}
            },
            {
                $limit : 1
            }
        ])
        return result[0]
    }

    async getLessmatchesWon(){
        const result = await this.teamModel.aggregate([
            {
                $sort : {matchesWon : 1}
            },
            {
                $limit : 1
            }
        ])
        return result[0]
    }

    async getLessmatchesPlayed(){
        const result = await this.teamModel.aggregate([
            {
                $sort : {matchesPlayed : 1}
            },
            {
                $limit : 1
            }
        ])
        return result[0]
    }

    async getMostmatchesLost(){
        const result = await this.teamModel.aggregate([
            {
                $sort : {matchesLost : -1}
            },
            {
                $limit : 1
            }
        ])

        return result[0]
    }

    async getMostpoint(){
        const result = await this.teamModel.aggregate([
            {
                $sort : {point : -1}
            },
            {
                $limit : 1
            }
        ])

        return result[0]
    }

    async getMostmatchesWon(){
        const result = await this.teamModel.aggregate([
            {
                $sort : {matchesWon : -1}
            },
            {
                $limit : 1
            }
        ]);

        return result[0]
    }


    async getMostmatchesPlayed(){
        const result = await this.teamModel.aggregate([
            {
                $sort : {matchesPlayed : -1}
            },
            {
                $limit : 1
            }
        ])

        return result[0]
    }

    async create(createTeamDto) {
        try {
            const team = await this.teamModel.create(createTeamDto);
            return team;
        } catch (err) {
            if (err.name === "ValidationError") {
                throw new BadRequestException(err.errors);
            }

            throw new ServiceUnavailableException();

        }
    }

    async findAll(name?: string, page?: string, limit?: string, sort?: string, minPoint?: string, maxPoint?: string) {

        const filter: any = {};

        if (name) {
            filter.name = { $regex: name, $options: "i" };
        }

        if(minPoint){
            filter.point = {...filter.point, $gt : Number(minPoint)}
        }

        if(maxPoint){
            filter.point = {...filter.point, $lt : Number(maxPoint)}
        }

        const pageNumber = Number(page) || 1;
        const limitNumber = Number(limit) || 5;
        const skip = (pageNumber - 1) * limitNumber;

        const sortOption: any = {};

        if(sort){
            sortOption[sort.replace("-","")] = sort.startsWith("-") ? -1 : 1
        }


        const data = await this.teamModel
            .find(filter)
            .populate("captain","name age matchesPlayed role totalRuns totalWickets")
            .sort(sortOption)
            .skip(skip)
            .limit(limitNumber);

        const total = await this.teamModel.countDocuments(filter);

        return {
            data,
            total,
            page: page,
            limit: limit
        }



    }

    async findOne(id: string) {
        const team = await this.teamModel.findById(id);
        if (!team) {
            throw new NotFoundException("Team not found");
        }
        return team;
    }


    async update(id: string, updateTeamDto: any) {
        const updateTeam = await this.teamModel.findByIdAndUpdate(id, updateTeamDto, { new: true });

        if (!updateTeam) {
            throw new NotFoundException("Team not found");
        }
        return updateTeam;
    }

    async remove(id: string) {
        const deletedTeam = await this.teamModel.findByIdAndDelete(id);

        if (!deletedTeam) {
            throw new NotFoundException("Team not found");
        }

        return {
            _id: id
        }
    }


    async setCaptain(teamId: string, playerId: string) {
        const team = await this.teamModel.findById(teamId);
        if (!team) {
            throw new NotFoundException("Team not found");
        }

        const player = await this.playerModel.findById(playerId);
        if (!player) {
            throw new NotFoundException("Player not found");
        }

        if (player.teamId?.toString() !== teamId) {
            throw new BadRequestException("Player is not part of this team");
        }

        team.captain = player._id;
        await team.save();

        return this.teamModel.findById(teamId).populate("captain", "name");
    }
}