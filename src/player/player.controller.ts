import { Body, Controller, Delete, Get, Param, Post, Put, Query, UseGuards } from "@nestjs/common";
import { PlayerService } from "./player.service";
import { CreatePlayerDto } from "./dto/create-player.dto";
import { JwtAuthGuard } from "src/auth/jwt-auth.guard";



@Controller("player")
export class PlayerController {
    constructor(private readonly playerService: PlayerService) { }



    @Get("less-matchesPlayed")
    getLessmatchesPlayed(){
        return this.playerService.getLessmatchesPlayed();
    }

    @Get("less-wickt-tecket")
    getLessWicketTacker(){
        return this.playerService.getLessWicketTacker()
    }

    @Get("less-scorer")
    getLessScore(){
        return this.playerService.getLessScore();
    }

    @Get("most-matchesPlayed")
    getMostmatchesPlayed(){
        return this.playerService.getMostmactchesPlayed();
    }

    @Get("top-wicket-tacker")
    getTopWicketTacker(){
        return this.playerService.getTopWicketTacker();
    }

    @Get("top-scorer")
    getTopScorer() {
        return this.playerService.getTopScorer();
    }

    @Post()
    create(@Body() createPlayerDto: CreatePlayerDto) {
        return this.playerService.create(createPlayerDto);
    }
 
    @UseGuards(JwtAuthGuard)
    @Get()
    findAll(@Query("name") name?: string, @Query("page") page?: string, @Query("limit") limit?: string, @Query("sort") sort?: string, @Query("minAge") minAge?: string, @Query("maxAge") maxAge?: string) {
        return this.playerService.findAll(name, page, limit, sort, minAge, maxAge);
    }

    @Get(":id")
    findOne(@Param("id") id: string) {
        return this.playerService.findOne(id);
    }



    @Put(":id")
    update(@Param("id") id: string, @Body() updatePlayerDto) {
        return this.playerService.update(id, updatePlayerDto);
    }

    @Delete(":id")
    remove(@Param("id") id: string) {
        return this.playerService.remove(id);
    }

    @Put(":id/assign-team")
    assignTeam(
        @Param("id") id: string,
        @Body("teamId") teamId: string
    ) {
        return this.playerService.assignTeam(id, teamId);
    }



}