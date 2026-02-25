"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WeeklyChartDto = exports.DashboardSummaryDto = exports.CategoryBreakdownDto = void 0;
class CategoryBreakdownDto {
    TRANSPORT;
    HOME_ENERGY;
    FOOD;
    WASTE;
}
exports.CategoryBreakdownDto = CategoryBreakdownDto;
class DashboardSummaryDto {
    currentMonthTotal;
    monthlyTarget;
    comparisonToAverage;
    categoryBreakdown;
    suggestions;
}
exports.DashboardSummaryDto = DashboardSummaryDto;
class WeeklyChartDto {
    weekTotal;
    days;
}
exports.WeeklyChartDto = WeeklyChartDto;
//# sourceMappingURL=analytics.dto.js.map