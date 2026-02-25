import { LeaderboardService } from './leaderboard.service';
export declare class LeaderboardController {
    private readonly leaderboardService;
    constructor(leaderboardService: LeaderboardService);
    getGlobalLeaderboard(limit: string): Promise<{
        rank: number;
        id: any;
        name: any;
        avatar: any;
        netEmissions: any;
        totalOffsets: any;
        walletLinked: boolean;
    }[]>;
}
