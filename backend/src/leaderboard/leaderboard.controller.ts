import { Controller, Get, Query } from '@nestjs/common';
import { LeaderboardService } from './leaderboard.service';

@Controller('api/v1/leaderboard')
export class LeaderboardController {
    constructor(private readonly leaderboardService: LeaderboardService) { }

    @Get('global')
    getGlobalLeaderboard(@Query('limit') limit: string) {
        const defaultLimit = limit ? parseInt(limit, 10) : 50;
        return this.leaderboardService.getGlobalLeaderboard(defaultLimit);
    }
}
