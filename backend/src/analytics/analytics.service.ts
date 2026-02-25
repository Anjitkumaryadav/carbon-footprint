import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Activity, ActivityDocument } from '../activities/schemas/activity.schema';
import { UsersService } from '../users/users.service';
import { SuggestionsService } from '../suggestions/suggestions.service'; // Added
import { DashboardSummaryDto, WeeklyChartDto } from './dto/analytics.dto';

@Injectable()
export class AnalyticsService {
    constructor(
        @InjectModel(Activity.name) private activityModel: Model<ActivityDocument>,
        private usersService: UsersService,
        private suggestionsService: SuggestionsService // Injected
    ) { }

    async getDashboardSummary(userId: string, targetDate: Date = new Date()): Promise<DashboardSummaryDto> {
        const user = await this.usersService.findById(userId);
        const startOfMonth = new Date(targetDate.getFullYear(), targetDate.getMonth(), 1);
        const endOfMonth = new Date(targetDate.getFullYear(), targetDate.getMonth() + 1, 0, 23, 59, 59);

        // 1. Current Month Total and Category Breakdown
        const activities = await this.activityModel.find({
            userId,
            date: { $gte: startOfMonth, $lte: endOfMonth }
        }).exec();

        let currentMonthTotal = 0;
        const categoryBreakdown: Record<string, number> = {
            TRANSPORT: 0,
            HOME_ENERGY: 0,
            FOOD: 0,
            WASTE: 0,
        };

        activities.forEach(activity => {
            currentMonthTotal += activity.carbonEmitted;
            if (categoryBreakdown[activity.category] !== undefined) {
                categoryBreakdown[activity.category] += activity.carbonEmitted;
            }
        });

        // 2. Comparison to Global/Regional Average (Mocked standard: 1500kg per month)
        const regionalAverage = 1500;
        let comparisonToAverage = 0;
        if (regionalAverage > 0) {
            // e.g. If current is 1000, avg is 1500 -> ((1000 - 1500)/1500) * 100 = -33% (Good)
            comparisonToAverage = ((currentMonthTotal - regionalAverage) / regionalAverage) * 100;
        }

        const dashboardDto: DashboardSummaryDto = {
            currentMonthTotal: parseFloat(currentMonthTotal.toFixed(2)),
            monthlyTarget: user?.monthlyTarget || 1500,
            comparisonToAverage: parseFloat(comparisonToAverage.toFixed(1)),
            categoryBreakdown: {
                TRANSPORT: parseFloat(categoryBreakdown.TRANSPORT.toFixed(2)),
                HOME_ENERGY: parseFloat(categoryBreakdown.HOME_ENERGY.toFixed(2)),
                FOOD: parseFloat(categoryBreakdown.FOOD.toFixed(2)),
                WASTE: parseFloat(categoryBreakdown.WASTE.toFixed(2)),
            },
            suggestions: []
        };

        // Inject the smart suggestions based on the newly calculated data
        dashboardDto.suggestions = await this.suggestionsService.generateSuggestions(dashboardDto);

        return dashboardDto;
    }

    async getWeeklyChart(userId: string, weekStart?: string): Promise<WeeklyChartDto> {
        let startDate = weekStart ? new Date(weekStart) : new Date();
        // If no start date given, default to 7 days ago
        if (!weekStart) {
            startDate.setDate(startDate.getDate() - 6);
            startDate.setHours(0, 0, 0, 0);
        }

        const endDate = new Date(startDate);
        endDate.setDate(startDate.getDate() + 6);
        endDate.setHours(23, 59, 59, 999);

        const activities = await this.activityModel.find({
            userId,
            date: { $gte: startDate, $lte: endDate }
        }).exec();

        // Initialize all 7 days with 0 to ensure the chart renders empty columns
        const daysMap = new Map<string, number>();
        const tempDate = new Date(startDate);
        for (let i = 0; i < 7; i++) {
            const dateStr = tempDate.toISOString().split('T')[0];
            daysMap.set(dateStr, 0);
            tempDate.setDate(tempDate.getDate() + 1);
        }

        let weekTotal = 0;
        activities.forEach(act => {
            const dateStr = new Date(act.date).toISOString().split('T')[0];
            if (daysMap.has(dateStr)) {
                daysMap.set(dateStr, (daysMap.get(dateStr) || 0) + act.carbonEmitted);
                weekTotal += act.carbonEmitted;
            }
        });

        const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

        const chartDays = Array.from(daysMap.entries()).map(([dateStr, emissions]) => {
            const d = new Date(dateStr);
            return {
                date: dayNames[d.getDay()], // Short name for the UI X-Axis
                emissions: parseFloat(emissions.toFixed(2))
            }
        });

        return {
            weekTotal: parseFloat(weekTotal.toFixed(2)),
            days: chartDays
        };
    }
}
