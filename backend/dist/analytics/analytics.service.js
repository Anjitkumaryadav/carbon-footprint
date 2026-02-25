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
exports.AnalyticsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const activity_schema_1 = require("../activities/schemas/activity.schema");
const users_service_1 = require("../users/users.service");
const suggestions_service_1 = require("../suggestions/suggestions.service");
let AnalyticsService = class AnalyticsService {
    activityModel;
    usersService;
    suggestionsService;
    constructor(activityModel, usersService, suggestionsService) {
        this.activityModel = activityModel;
        this.usersService = usersService;
        this.suggestionsService = suggestionsService;
    }
    async getDashboardSummary(userId, targetDate = new Date()) {
        const user = await this.usersService.findById(userId);
        const startOfMonth = new Date(targetDate.getFullYear(), targetDate.getMonth(), 1);
        const endOfMonth = new Date(targetDate.getFullYear(), targetDate.getMonth() + 1, 0, 23, 59, 59);
        const activities = await this.activityModel.find({
            userId,
            date: { $gte: startOfMonth, $lte: endOfMonth }
        }).exec();
        let currentMonthTotal = 0;
        const categoryBreakdown = {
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
        const regionalAverage = 1500;
        let comparisonToAverage = 0;
        if (regionalAverage > 0) {
            comparisonToAverage = ((currentMonthTotal - regionalAverage) / regionalAverage) * 100;
        }
        const dashboardDto = {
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
        dashboardDto.suggestions = await this.suggestionsService.generateSuggestions(dashboardDto);
        return dashboardDto;
    }
    async getWeeklyChart(userId, weekStart) {
        let startDate = weekStart ? new Date(weekStart) : new Date();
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
        const daysMap = new Map();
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
                date: dayNames[d.getDay()],
                emissions: parseFloat(emissions.toFixed(2))
            };
        });
        return {
            weekTotal: parseFloat(weekTotal.toFixed(2)),
            days: chartDays
        };
    }
};
exports.AnalyticsService = AnalyticsService;
exports.AnalyticsService = AnalyticsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(activity_schema_1.Activity.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        users_service_1.UsersService,
        suggestions_service_1.SuggestionsService])
], AnalyticsService);
//# sourceMappingURL=analytics.service.js.map