import { Controller, Get, UseGuards, Request, Query } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('api/v1/analytics')
export class AnalyticsController {
    constructor(private readonly analyticsService: AnalyticsService) { }

    @Get('dashboard')
    getDashboardSummary(@Request() req: any, @Query('referenceDate') referenceDate?: string) {
        const targetDate = referenceDate ? new Date(referenceDate) : new Date();
        return this.analyticsService.getDashboardSummary(req.user.userId, targetDate);
    }

    @Get('weekly-chart')
    getWeeklyChart(@Request() req: any, @Query('weekStart') weekStart?: string) {
        return this.analyticsService.getWeeklyChart(req.user.userId, weekStart);
    }
}
