export declare enum ActivityCategory {
    TRANSPORT = "TRANSPORT",
    HOME_ENERGY = "HOME_ENERGY",
    FOOD = "FOOD",
    WASTE = "WASTE"
}
export declare class CreateActivityDto {
    date: string;
    category: ActivityCategory;
    subCategory: string;
    value: number;
}
