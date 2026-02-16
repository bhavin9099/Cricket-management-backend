import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { Team_MODEL, TeamSchema } from "src/schemas/team.schema";
import { TeamController } from "./team.controller";
import { TeamService } from "./team.service";
import { Player_MODEL, PlayerSchema } from "src/schemas/player.schema";



@Module({
    imports : [MongooseModule.forFeature([{name : Team_MODEL, schema : TeamSchema},{name : Player_MODEL,schema : PlayerSchema}])],
    controllers : [TeamController],
    providers : [TeamService],
    exports : [MongooseModule],
})

export class teamModel{}