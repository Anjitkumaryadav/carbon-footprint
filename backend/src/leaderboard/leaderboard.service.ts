import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from '../users/schemas/user.schema';

@Injectable()
export class LeaderboardService {
    constructor(
        @InjectModel(User.name) private userModel: Model<UserDocument>
    ) { }

    async getGlobalLeaderboard(limit: number = 50) {
        // Sort users by totalEmissions in ascending order (Lowest is best)
        // Note: In production, we'd use 'Net Emissions' (Total - Offsets) 
        // and calculate this via a proper aggregation pipeline or Redis materialized view 
        // for scalability. For Hackathon, MongoDB sorting is sufficient.

        const topUsers = await this.userModel.aggregate([
            {
                $addFields: {
                    netEmissions: { $max: [{ $subtract: ["$totalEmissions", "$totalOffsets"] }, 0] }
                }
            },
            { $sort: { netEmissions: 1 } },
            { $limit: limit },
            { $project: { password: 0, role: 0, email: 0 } } // Exclude sensitive PII
        ]).exec();

        return topUsers.map((user, index) => ({
            rank: index + 1,
            id: user._id,
            name: user.name,
            avatar: user.avatar,
            netEmissions: user.netEmissions,
            totalOffsets: user.totalOffsets,
            walletLinked: !!user.walletAddress
        }));
    }
}
