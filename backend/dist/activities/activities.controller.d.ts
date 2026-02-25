import { ActivitiesService } from './activities.service';
import { CreateActivityDto } from './dto/create-activity.dto';
export declare class ActivitiesController {
    private readonly activitiesService;
    constructor(activitiesService: ActivitiesService);
    create(req: any, createActivityDto: CreateActivityDto): Promise<import("./schemas/activity.schema").Activity>;
    findAll(req: any, limit: string, page: string): Promise<{
        data: (import("mongoose").Document<unknown, {}, import("./schemas/activity.schema").ActivityDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/activity.schema").Activity & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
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
    delete(req: any, activityId: string): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/activity.schema").ActivityDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/activity.schema").Activity & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
}
