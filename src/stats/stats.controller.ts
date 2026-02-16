import { Controller, Get } from "@nestjs/common";
import { Stats } from "./stats.service";




@Controller("stats")
export class StatsController {
    constructor(private readonly statsService : Stats){}

    @Get("batting-ranking")
    getBattingRanking(){
        return this.statsService.getBattingRanking();
    }

    @Get("bowling-ranking")
    getBowlingRanking(){
        return this.statsService.getBowlingRanking();
    }

    @Get("allrounder-ranking")
    getAllrounder(){
        return this.statsService.getAllrounder();
    }
}