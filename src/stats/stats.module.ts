import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { Player_MODEL, PlayerSchema } from "src/schemas/player.schema";
import { StatsController } from "./stats.controller";
import { Stats } from "./stats.service";



@Module({
    imports : [
        MongooseModule.forFeature([
            {name : Player_MODEL, schema : PlayerSchema}
        ])
    ],
    controllers : [StatsController],
    providers : [Stats]
})

export class StatsModule {}