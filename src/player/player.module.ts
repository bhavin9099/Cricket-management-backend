import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { Player_MODEL, PlayerSchema } from "src/schemas/player.schema";
import { PlayerController } from "./player.controller";
import { PlayerService } from "./player.service";
import { Team_MODEL, TeamSchema } from "src/schemas/team.schema";



@Module({
    imports : [MongooseModule.forFeature([{name : Player_MODEL, schema : PlayerSchema},{name : Team_MODEL, schema : TeamSchema}])],
    controllers  :[PlayerController],
    providers  : [PlayerService],
    exports : [MongooseModule],

})

export class playerModel{}