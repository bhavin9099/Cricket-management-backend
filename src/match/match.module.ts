import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { MatchController } from "./match.controller";
import { MatchService } from "./match.service";
import {
  Match_MODEL,
  MatchSchema,
} from "src/schemas/match.schema";
import {
  Team_MODEL,
  TeamSchema,
} from "src/schemas/team.schema";

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Match_MODEL, schema: MatchSchema },
      { name: Team_MODEL, schema: TeamSchema },
    ]),
  ],
  controllers: [MatchController],
  providers: [MatchService],
})
export class MatchModule {}
