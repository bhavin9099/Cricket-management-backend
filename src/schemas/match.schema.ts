import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Types, Document } from "mongoose";

@Schema({ timestamps: true })
export class Match {

  @Prop({ type: Types.ObjectId, ref: "Team", required: true })
  teamA: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: "Team", required: true })
  teamB: Types.ObjectId;

  @Prop({ required: true })
  venue: string;

  @Prop({ required: true })
  date: Date;

  @Prop({ enum: ["upcoming", "completed"], default: "upcoming" })
  status: string;

  @Prop({ type: Types.ObjectId, ref: "Team", default: null })
  winner: Types.ObjectId;
}

export type MatchDocument = Match & Document;

export const MatchSchema = SchemaFactory.createForClass(Match);
export const Match_MODEL = Match.name;
