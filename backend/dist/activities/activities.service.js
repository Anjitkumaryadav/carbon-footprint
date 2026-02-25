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
exports.ActivitiesService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const activity_schema_1 = require("./schemas/activity.schema");
const emission_factors_1 = require("../constants/emission-factors");
const users_service_1 = require("../users/users.service");
let ActivitiesService = class ActivitiesService {
    activityModel;
    usersService;
    constructor(activityModel, usersService) {
        this.activityModel = activityModel;
        this.usersService = usersService;
    }
    async create(userId, createActivityDto) {
        const { category, subCategory, value } = createActivityDto;
        const factorMap = emission_factors_1.EMISSION_FACTORS[category];
        if (!factorMap) {
            throw new common_1.BadRequestException(`Invalid category: ${category}`);
        }
        const factor = factorMap[subCategory];
        if (factor === undefined) {
            throw new common_1.BadRequestException(`Invalid subCategory: ${subCategory} for category: ${category}`);
        }
        const carbonEmitted = value * factor;
        const newActivity = new this.activityModel({
            ...createActivityDto,
            userId,
            carbonEmitted,
        });
        const saved = await newActivity.save();
        await this.usersService.findById(userId).then(user => {
            if (user) {
                user.totalEmissions += carbonEmitted;
                user.save();
            }
        });
        return saved;
    }
    async findAllByUser(userId, limit = 20, page = 1) {
        const skip = (page - 1) * limit;
        const [data, total] = await Promise.all([
            this.activityModel.find({ userId }).sort({ date: -1 }).skip(skip).limit(limit).exec(),
            this.activityModel.countDocuments({ userId }).exec()
        ]);
        return {
            data,
            meta: {
                total,
                page,
                lastPage: Math.ceil(total / limit)
            }
        };
    }
    async delete(userId, activityId) {
        const activity = await this.activityModel.findOneAndDelete({ _id: activityId, userId }).exec();
        if (activity) {
            await this.usersService.findById(userId).then(user => {
                if (user) {
                    user.totalEmissions -= activity.carbonEmitted;
                    if (user.totalEmissions < 0)
                        user.totalEmissions = 0;
                    user.save();
                }
            });
        }
        return activity;
    }
};
exports.ActivitiesService = ActivitiesService;
exports.ActivitiesService = ActivitiesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(activity_schema_1.Activity.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        users_service_1.UsersService])
], ActivitiesService);
//# sourceMappingURL=activities.service.js.map