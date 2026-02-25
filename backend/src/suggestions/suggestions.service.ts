import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { SuggestionRule, SuggestionRuleDocument } from './schemas/suggestion-rule.schema';
import { DashboardSummaryDto } from '../analytics/dto/analytics.dto';

@Injectable()
export class SuggestionsService implements OnModuleInit {
    constructor(
        @InjectModel(SuggestionRule.name) private ruleModel: Model<SuggestionRuleDocument>,
    ) { }

    // Seed default rules for hackathon
    async onModuleInit() {
        const count = await this.ruleModel.countDocuments();
        if (count === 0) {
            await this.ruleModel.insertMany([
                {
                    isActive: true,
                    targetCategory: 'TRANSPORT',
                    condition: { metric: 'PERCENTAGE_OF_TOTAL', operator: 'GREATER_THAN', threshold: 40 },
                    content: {
                        title: 'Use Public Transport',
                        description: 'Transport is a major part of your footprint. Taking the bus saves huge amounts of CO2.',
                        iconType: 'bus',
                        actionUrl: '/actions/transport'
                    },
                    estimatedImpact: 15
                },
                {
                    isActive: true,
                    targetCategory: 'HOME_ENERGY',
                    condition: { metric: 'ABSOLUTE_VALUE', operator: 'GREATER_THAN', threshold: 50 },
                    content: {
                        title: 'Switch to LED Bulbs',
                        description: 'Your energy usage is high. LED bulbs use 75% less energy than incandescent lighting.',
                        iconType: 'bulb',
                        actionUrl: '/actions/energy'
                    },
                    estimatedImpact: 20
                },
                {
                    isActive: true,
                    targetCategory: 'FOOD',
                    condition: { metric: 'PERCENTAGE_OF_TOTAL', operator: 'GREATER_THAN', threshold: 30 },
                    content: {
                        title: 'Try Meatless Mondays',
                        description: 'Replacing one meat meal reduces your footprint by up to 3kg CO2e.',
                        iconType: 'food',
                        actionUrl: '/actions/food'
                    },
                    estimatedImpact: 12
                }
            ]);
        }
    }

    async generateSuggestions(dashboardData: DashboardSummaryDto): Promise<any[]> {
        const rules = await this.ruleModel.find({ isActive: true }).exec();
        const activeSuggestions = [];

        for (const rule of rules) {
            const categoryValue = dashboardData.categoryBreakdown[rule.targetCategory as keyof typeof dashboardData.categoryBreakdown] || 0;

            let metricValue = 0;
            if (rule.condition.metric === 'PERCENTAGE_OF_TOTAL') {
                metricValue = dashboardData.currentMonthTotal > 0
                    ? (categoryValue / dashboardData.currentMonthTotal) * 100
                    : 0;
            } else if (rule.condition.metric === 'ABSOLUTE_VALUE') {
                metricValue = categoryValue;
            }

            let isTriggered = false;
            if (rule.condition.operator === 'GREATER_THAN') {
                isTriggered = metricValue > rule.condition.threshold;
            } else if (rule.condition.operator === 'LESS_THAN') {
                isTriggered = metricValue < rule.condition.threshold;
            }

            if (isTriggered) {
                activeSuggestions.push(rule.content);
            }
        }

        // Limit to top 2 for UI (as per design)
        return activeSuggestions.slice(0, 2);
    }
}
