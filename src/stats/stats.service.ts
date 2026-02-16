import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Player_MODEL, PlayerDocument } from "src/schemas/player.schema";



@Injectable()
export class Stats {

    constructor(
        @InjectModel(Player_MODEL)
        private readonly playerModel: Model<PlayerDocument>
    ) { }

    async getBattingRanking() {
        return this.playerModel.aggregate([
            {
                $addFields: {
                    average: {
                        $cond: [
                            {
                                $eq: ["matchesPlayed", 0]
                            },
                            0,
                            { $divide: ["$totalRuns", "$matchesPlayed"] }
                        ]
                    }
                },


            },
            {
                $sort: { average: -1 }
            },
            {
                $limit: 10
            },
            {
                $project: {
                    name: 1,
                    totalRuns: 1,
                    matchesPlayed: 1,
                    average: { $round: ["$average", 2] }
                }
            }
        ])
    }

    async getBowlingRanking(){
        return this.playerModel.aggregate([
            {
                $sort : {totalWickets : -1}
            },
            {
                $limit : 10
            },
            {
                $project : {
                    name : 1,
                    totalWickets : 1,
                    matchesPlayed : 1
                }
            }
        ])
    }

    async getAllrounder(){
        return this.playerModel.aggregate([
            {
                $match : {
                    totalRuns : { $gte : 500},
                    totalWickets : { $gte : 15}
                }
            },
            {
                $addFields : {
                    score : {
                        $add : [
                            {$multiply : ["$totalRuns",1]},
                            { $multiply : ["$totalWickets",10]}
                        ]
                    }
                }
            },
            {
                $sort : {score : -1}
            },
            {
                $limit : 10
            },
            {
                $project : {
                    name : 1,
                    totalRuns : 1,
                    totalWickets : 1,
                    score : 1
                }
            }
        ])
    }
}