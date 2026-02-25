"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LeaderboardService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const user_schema_1 = require("../users/schemas/user.schema");
let LeaderboardService = class LeaderboardService {
    userModel;
    constructor(userModel) {
        this.userModel = userModel;
    }
    async getGlobalLeaderboard(limit = 50) {
        const topUsers = await this.userModel.aggregate([
            {
                $addFields: {
                    netEmissions: { $max: [{ $subtract: ["$totalEmissions", "$totalOffsets"] }, 0] }
                }
            },
            { $sort: { netEmissions: 1 } },
            { $limit: limit },
            { $project: { password: 0, role: 0, email: 0 } }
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
};
exports.LeaderboardService = LeaderboardService;
exports.LeaderboardService = LeaderboardService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], LeaderboardService);
//# sourceMappingURL=leaderboard.service.js.map