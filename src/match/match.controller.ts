import { Body, Controller, Get, Param, Post, Put, Query, UseGuards } from "@nestjs/common";
import { MatchService } from "./match.service";
import { CreateMatchDto } from "./dto/create-match.dto";
import { JwtAuthGuard } from "src/auth/jwt-auth.guard";



@Controller("match")
export class MatchController {
    constructor(private readonly matchService: MatchService) { }


    @Get("leaderboard")
    getLeaderBoard(){
        return this.matchService.getLeaderBoard()
    }

    @Get("point-table")
    getPointTable() {
        return this.matchService.getPointTable();
    }

    @UseGuards(JwtAuthGuard)
    @Get()
    findAll(
        @Query("name") name?: string,
        @Query("page") page?: string,
        @Query("limit") limit?: string,
        @Query("sort") sort?: string,
        @Query("status") status?: string) {
        return this.matchService.findAll(name, page, limit, sort, status);
    }




    @Get(":id")
    findOne(@Param("id") id: string) {
        return this.matchService.findOne(id);
    }


    @Post()
    create(@Body() createMathDto: CreateMatchDto) {
        return this.matchService.create(createMathDto);
    }

    @Put(":id/complete")
    completeMatch(
        @Param("id") id: string,
        @Body("winnerId") winnerId: string
    ) {
        return this.matchService.completeMatch(id, winnerId);
    }



}
