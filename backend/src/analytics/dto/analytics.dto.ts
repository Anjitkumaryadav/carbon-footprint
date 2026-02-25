export class CategoryBreakdownDto {
    TRANSPORT: number;
    HOME_ENERGY: number;
    FOOD: number;
    WASTE: number;
}

export class DashboardSummaryDto {
    currentMonthTotal: number;
    monthlyTarget: number;
    comparisonToAverage: number;
    categoryBreakdown: CategoryBreakdownDto;
    suggestions: any[]; // Kept generic here, filled by SuggestionsModule
}

export class WeeklyChartDto {
    weekTotal: number;
    days: { date: string, emissions: number }[];
}
