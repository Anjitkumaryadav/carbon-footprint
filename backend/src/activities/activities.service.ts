import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Activity, ActivityDocument } from './schemas/activity.schema';
import { CreateActivityDto } from './dto/create-activity.dto';
import { EMISSION_FACTORS } from '../constants/emission-factors';
import { UsersService } from '../users/users.service';

@Injectable()
export class ActivitiesService {
    constructor(
        @InjectModel(Activity.name) private activityModel: Model<ActivityDocument>,
        private usersService: UsersService
    ) { }

    async create(userId: string, createActivityDto: CreateActivityDto): Promise<Activity> {
        const { category, subCategory, value } = createActivityDto;

        // 1. Calculate CO2 Equivalent securely on backend
        const factorMap = EMISSION_FACTORS[category as keyof typeof EMISSION_FACTORS];
        if (!factorMap) {
            throw new BadRequestException(`Invalid category: ${category}`);
        }

        const factor = factorMap[subCategory as keyof typeof factorMap];
        if (factor === undefined) {
            throw new BadRequestException(`Invalid subCategory: ${subCategory} for category: ${category}`);
        }

        const carbonEmitted = value * factor;

        // 2. Insert the ledger record
        const newActivity = new this.activityModel({
            ...createActivityDto,
            userId,
            carbonEmitted,
        });
        const saved = await newActivity.save();

        // 3. Update the User's lifetime total asynchronously
        await this.usersService.findById(userId).then(user => {
            if (user) {
                user.totalEmissions += carbonEmitted;
                user.save();
            }
        });

        return saved;
    }

    async findAllByUser(userId: string, limit: number = 20, page: number = 1) {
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

    async delete(userId: string, activityId: string) {
        // Only allow deletion of their own activity
        const activity = await this.activityModel.findOneAndDelete({ _id: activityId, userId }).exec();

        if (activity) {
            // Re-adjust total
            await this.usersService.findById(userId).then(user => {
                if (user) {
                    user.totalEmissions -= activity.carbonEmitted;
                    if (user.totalEmissions < 0) user.totalEmissions = 0;
                    user.save();
                }
            });
        }

        return activity;
    }
}
