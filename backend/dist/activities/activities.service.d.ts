import { Model } from 'mongoose';
import { Activity, ActivityDocument } from './schemas/activity.schema';
import { CreateActivityDto } from './dto/create-activity.dto';
import { UsersService } from '../users/users.service';
export declare class ActivitiesService {
    private activityModel;
    private usersService;
    constructor(activityModel: Model<ActivityDocument>, usersService: UsersService);
    create(userId: string, createActivityDto: CreateActivityDto): Promise<Activity>;
    findAllByUser(userId: string, limit?: number, page?: number): Promise<{
        data: (import("mongoose").Document<unknown, {}, ActivityDocument, {}, import("mongoose").DefaultSchemaOptions> & Activity & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
        meta: {
            total: number;
            page: number;
            lastPage: number;
        };
    }>;
    delete(userId: string, activityId: string): Promise<(import("mongoose").Document<unknown, {}, ActivityDocument, {}, import("mongoose").DefaultSchemaOptions> & Activity & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
}
