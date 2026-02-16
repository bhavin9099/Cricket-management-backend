import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

import { Document, Types } from 'mongoose';

@Schema({
    timestamps: true
})
export class Player {

    @Prop({ required: true })
    name: string;

    @Prop({ required: true })
    age: number;

    @Prop({ required: true, enum: ['batsman', 'bowler', 'allrounder'] })
    role: string;

    @Prop({ type: Types.ObjectId, ref: 'Team', default: null })
    teamId: Types.ObjectId;

    @Prop({default : 0})
    totalRuns : number

    @Prop({default  :0})
    totalWickets : number

    @Prop({default  :0})
     matchesPlayed: number;

}

const schema = SchemaFactory.createForClass(Player);

export type PlayerDocument = Player & Document;

export const Player_MODEL = Player.name;

export const PlayerSchema = schema;

