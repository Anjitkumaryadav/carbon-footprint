import { OnModuleInit } from '@nestjs/common';
import { Model } from 'mongoose';
import { SuggestionRuleDocument } from './schemas/suggestion-rule.schema';
import { DashboardSummaryDto } from '../analytics/dto/analytics.dto';
export declare class SuggestionsService implements OnModuleInit {
    private ruleModel;
    constructor(ruleModel: Model<SuggestionRuleDocument>);
    onModuleInit(): Promise<void>;
    generateSuggestions(dashboardData: DashboardSummaryDto): Promise<any[]>;
}
