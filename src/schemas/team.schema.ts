import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Double, Types } from "mongoose";



@Schema({
    timestamps: true
})

export class Team {

    @Prop({ required: true })
    name: string

    @Prop({ required: true })
    city: string

    @Prop({ type: Types.ObjectId, ref: "Player", default: null })
    captain: Types.ObjectId;

    @Prop({ required: true })
    coach: string

    @Prop({ default: 0 })
    matchesPlayed: number

    @Prop({ default: 0 })
    matchesWon: number

    @Prop({ default: 0 })
    matchesLost: number

    @Prop({ default: 0 })
    point: number


}

const schema = SchemaFactory.createForClass(Team);

export type TeamDocument = Team & Document;

export const Team_MODEL = Team.name;

export const TeamSchema = schema;