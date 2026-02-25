export declare class CategoryBreakdownDto {
    TRANSPORT: number;
    HOME_ENERGY: number;
    FOOD: number;
    WASTE: number;
}
export declare class DashboardSummaryDto {
    currentMonthTotal: number;
    monthlyTarget: number;
    comparisonToAverage: number;
    categoryBreakdown: CategoryBreakdownDto;
    suggestions: any[];
}
export declare class WeeklyChartDto {
    weekTotal: number;
    days: {
        date: string;
        emissions: number;
    }[];
}
