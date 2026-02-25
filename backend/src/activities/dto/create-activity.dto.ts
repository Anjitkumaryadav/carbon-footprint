import { IsEnum, IsNumber, IsString, IsNotEmpty, Min, IsDateString } from 'class-validator';

export enum ActivityCategory {
    TRANSPORT = 'TRANSPORT',
    HOME_ENERGY = 'HOME_ENERGY',
    FOOD = 'FOOD',
    WASTE = 'WASTE',
}

export class CreateActivityDto {
    @IsDateString()
    date: string;

    @IsEnum(ActivityCategory)
    category: ActivityCategory;

    @IsString()
    @IsNotEmpty()
    subCategory: string; // e.g., CAR_PETROL, ELECTRICITY

    @IsNumber()
    @Min(0.01)
    value: number; // e.g. distance or kwh
}
