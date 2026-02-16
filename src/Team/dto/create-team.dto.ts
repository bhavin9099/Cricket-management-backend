import { IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";



export class CreateTeamDto {

    @IsNotEmpty()
    name : string;

    @IsNotEmpty()
    @IsString()
    city : string;

    @IsNotEmpty()
    @IsString()
    @IsOptional()
    captain : string;

    @IsNotEmpty()
    @IsString()
    coach : string;

    @IsNotEmpty()
    @IsNumber()
    matchesPlayed : number;

    @IsNotEmpty()
    @IsNumber()
    matchesWon : number;

    @IsNotEmpty()
    @IsNumber()
    matchesLost : number;

    @IsNotEmpty()
    @IsNumber()
    point : number;
}