import { Model } from 'mongoose';
import { UserDocument } from '../users/schemas/user.schema';
export declare class LeaderboardService {
    private userModel;
    constructor(userModel: Model<UserDocument>);
    getGlobalLeaderboard(limit?: number): Promise<{
        rank: number;
        id: any;
        name: any;
        avatar: any;
        netEmissions: any;
        totalOffsets: any;
        walletLinked: boolean;
    }[]>;
}
