import { IsMongoId, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";
import { LargeNumberLike } from "crypto";
import { Types } from "mongoose";



export class CreatePlayerDto {

    @IsNotEmpty()
    @IsString()
    name : string;

    @IsNotEmpty()
    @IsNumber()
    age : number;

    @IsNotEmpty()
    @IsString()
    role : string;

    @IsNotEmpty()
    @IsMongoId()
    @IsOptional()
    teamId : string;


    @IsNotEmpty()
    @IsNumber()
    totalRuns : number;

    @IsNotEmpty()
    @IsNumber()
    totalWickets : number;

    @IsNotEmpty()
    @IsNumber()
    matchesPlayed : number;
}