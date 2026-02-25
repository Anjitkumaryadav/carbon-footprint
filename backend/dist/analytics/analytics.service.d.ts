import { Model } from 'mongoose';
import { ActivityDocument } from '../activities/schemas/activity.schema';
import { UsersService } from '../users/users.service';
import { SuggestionsService } from '../suggestions/suggestions.service';
import { DashboardSummaryDto, WeeklyChartDto } from './dto/analytics.dto';
export declare class AnalyticsService {
    private activityModel;
    private usersService;
    private suggestionsService;
    constructor(activityModel: Model<ActivityDocument>, usersService: UsersService, suggestionsService: SuggestionsService);
    getDashboardSummary(userId: string, targetDate?: Date): Promise<DashboardSummaryDto>;
    getWeeklyChart(userId: string, weekStart?: string): Promise<WeeklyChartDto>;
}
