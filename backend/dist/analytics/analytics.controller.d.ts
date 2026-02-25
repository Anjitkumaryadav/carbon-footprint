import { AnalyticsService } from './analytics.service';
export declare class AnalyticsController {
    private readonly analyticsService;
    constructor(analyticsService: AnalyticsService);
    getDashboardSummary(req: any, referenceDate?: string): Promise<import("./dto/analytics.dto").DashboardSummaryDto>;
    getWeeklyChart(req: any, weekStart?: string): Promise<import("./dto/analytics.dto").WeeklyChartDto>;
}
