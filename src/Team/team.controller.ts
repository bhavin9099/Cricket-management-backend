import { Controller, Post, Body, Get, Param, Put, Delete, Query, UseGuards } from "@nestjs/common";
import { TeamService } from "./team.service";
import { JwtAuthGuard } from "src/auth/jwt-auth.guard";


@Controller("team")
export class TeamController {
    constructor(private readonly teamService: TeamService) { }


    @Get("less-point")
    getLessPoint(){
        return this.teamService.getLessPoint()
    }

    @Get("less-matchesLost")
    getLessmatchesLost(){
        return this.teamService.getLessmatchesLost()
    }

    @Get("less-matchesWon")
    getLessmatchesWon(){
        return this.teamService.getLessmatchesWon();
    }

    @Get("less-matchesPlayed")
    getLessmatchesPlayed(){
        return this.teamService.getLessmatchesPlayed();
    }

    @Get("most-matchesLost")
    getMostmatchesLost(){
        return this.teamService.getMostmatchesLost()
    }

    @Get("most-point")
    getMostpoint(){
        return this.teamService.getMostpoint()
    }

    @Get("most-matchesWon")
    getMostmatchesWon(){
        return this.teamService.getMostmatchesWon()
    }

    @Get("most-matchesPlayed")
    getMostmatchesPlayed(){
        return this.teamService.getMostmatchesPlayed()
    }

    @Post()
    create(@Body() createTeamDto) {
        return this.teamService.create(createTeamDto);
    }

    
    @UseGuards(JwtAuthGuard)
    @Get()
    findAll(@Query("name") name?: string,
        @Query("page") page?: string,
        @Query("limit") limit?: string,
        @Query("sort") sort?: string,
        @Query("minPoint") minPoint?: string,
        @Query("maxPoint") maxPoint?: string) {
        return this.teamService.findAll(name, page, limit, sort, minPoint, maxPoint);
    }

    @Get(":id")
    findOne(@Param("id") id: string) {
        return this.teamService.findOne(id);
    }

    @Put(":id")
    update(@Param("id") id: string, @Body() updateTeamDto) {
        return this.teamService.update(id, updateTeamDto);
    }

    @Delete(":id")
    remove(@Param("id") id: string) {
        return this.teamService.remove(id)
    }

    @Put(":id/set-captain")
    setCaptain(
        @Param("id") id: string,
        @Body("playerId") playerId: string
    ) {
        return this.teamService.setCaptain(id, playerId)
    }
}