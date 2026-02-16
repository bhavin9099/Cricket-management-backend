import { IsDateString, IsMongoId, IsNotEmpty } from "class-validator";




export class CreateMatchDto {

    @IsNotEmpty()
    @IsMongoId()
    teamA: string;

    @IsNotEmpty()
    @IsMongoId()
    teamB: string;

    @IsNotEmpty()
    venue: string;

    @IsNotEmpty()
    @IsDateString()
    date: string;
}