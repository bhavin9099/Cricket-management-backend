import {
    BadRequestException,
    Injectable,
    NotFoundException,
} from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Match_MODEL, MatchDocument } from "src/schemas/match.schema";
import { Team_MODEL, TeamDocument } from "src/schemas/team.schema";
import { Types } from "mongoose";
import { CreateMatchDto } from "./dto/create-match.dto";

@Injectable()
export class MatchService {
    constructor(
        @InjectModel(Match_MODEL)
        private readonly matchModel: Model<MatchDocument>,

        @InjectModel(Team_MODEL)
        private readonly teamModel: Model<TeamDocument>,
    ) { }

    async getLeaderBoard() {
        return this.matchModel.aggregate([
            {
                $project: {
                    teams: ["$teamA", "$teamB"],
                    winner: 1
                }
            },
            {
                $unwind: "$teams"
            },
            {
                $addFields: {
                    teamObjectId: { $toObjectId: "$teams" },
                    winnerObjectId: { $toObjectId: "$winner" }
                }
            },
            {
                $group: {
                    _id: "$teamObjectId",
                    matchesPlayed: { $sum: 1 },
                    wins: {
                        $sum: {
                            $cond: [
                                { $eq: ["$teamObjectId", "$winnerObjectId"] },
                                1,
                                0
                            ]
                        }
                    }
                }
            },
            {
                $lookup: {
                    from: "teams",
                    localField: "_id",
                    foreignField: "_id",
                    as: "team"
                }
            },
            {
                $unwind: "$team"
            },
            {
                $project: {
                    teamName: "$team.name",
                    matchesPlayed: 1,
                    wins: 1,
                    loss: {
                        $subtract: ["$matchesPlayed", "$wins"]
                    },
                    point: {
                        $multiply: ["$wins", 2]
                    }
                }
            },
            {
                $sort: { wins: -1 }
            }
        ])
    }



    async findAll(name?: string, page?: string, limit?: string, sort?: string, status?: string) {

        const filter: any = {};

        if (name) {
            filter.name = { $regex: name, $options: "i" };
        }

        if (status) {
            filter.status = status;
        }


        const pageNumber = Number(page) || 1;
        const limitNumber = Number(limit) || 5;
        const skip = (pageNumber - 1) * limitNumber;

        const sortOption: any = {};

        if (sort) {
            sortOption[sort.replace("-", "")] = sort.startsWith("-") ? -1 : 1;
        }


        const data = await this.matchModel.
            find(filter).
            populate("teamA", "name city").
            populate("teamB", "name city").
            populate("winner", "name city point").
            sort(sortOption).
            skip(skip).
            limit(limitNumber);

        const total = await this.matchModel.countDocuments(filter);

        return {
            data,
            total,
            page: page,
            limit: limit
        }

        //const match = await this.matchModel.find();
        //return match;
    }

    async findOne(id: string) {
        const match = await this.matchModel.findById(id);
        if (!match) {
            throw new NotFoundException("Match not found");
        }
        return match;
    }



    async create(createMatchDto: CreateMatchDto) {
        if (createMatchDto.teamA === createMatchDto.teamB) {
            throw new BadRequestException("Both teams cannot be same");
        }

        return this.matchModel.create(createMatchDto);
    }

    async completeMatch(matchId: string, winnerId: string) {
        const match = await this.matchModel.findById(matchId);

        if (!match) {
            throw new NotFoundException("Match not found");
        }

        if (match.status === "completed") {
            throw new BadRequestException("Match already completed");
        }

        if (
            winnerId !== match.teamA.toString() &&
            winnerId !== match.teamB.toString()
        ) {
            throw new BadRequestException("Winner must be teamA or teamB");
        }


        match.status = "completed";
        match.winner = new Types.ObjectId(winnerId);
        await match.save();

        const teamA = await this.teamModel.findById(match.teamA);
        const teamB = await this.teamModel.findById(match.teamB);

        if (!teamA || !teamB) {
            throw new NotFoundException("Team not found");
        }

        teamA.matchesPlayed += 1;
        teamB.matchesPlayed += 1;

        if (winnerId === teamA._id.toString()) {
            teamA.matchesWon += 1;
            teamA.point += 2;
            teamB.matchesLost += 1;
        } else {
            teamB.matchesWon += 1;
            teamB.point += 2;
            teamA.matchesLost += 1;
        }

        await teamA.save();
        await teamB.save();

        return match;
    }

    async getPointTable() {
        return this.teamModel.find().sort({ point: -1, matchesWon: -1 })
    }
}
