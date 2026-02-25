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
exports.SuggestionsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const suggestion_rule_schema_1 = require("./schemas/suggestion-rule.schema");
let SuggestionsService = class SuggestionsService {
    ruleModel;
    constructor(ruleModel) {
        this.ruleModel = ruleModel;
    }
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
    async generateSuggestions(dashboardData) {
        const rules = await this.ruleModel.find({ isActive: true }).exec();
        const activeSuggestions = [];
        for (const rule of rules) {
            const categoryValue = dashboardData.categoryBreakdown[rule.targetCategory] || 0;
            let metricValue = 0;
            if (rule.condition.metric === 'PERCENTAGE_OF_TOTAL') {
                metricValue = dashboardData.currentMonthTotal > 0
                    ? (categoryValue / dashboardData.currentMonthTotal) * 100
                    : 0;
            }
            else if (rule.condition.metric === 'ABSOLUTE_VALUE') {
                metricValue = categoryValue;
            }
            let isTriggered = false;
            if (rule.condition.operator === 'GREATER_THAN') {
                isTriggered = metricValue > rule.condition.threshold;
            }
            else if (rule.condition.operator === 'LESS_THAN') {
                isTriggered = metricValue < rule.condition.threshold;
            }
            if (isTriggered) {
                activeSuggestions.push(rule.content);
            }
        }
        return activeSuggestions.slice(0, 2);
    }
};
exports.SuggestionsService = SuggestionsService;
exports.SuggestionsService = SuggestionsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(suggestion_rule_schema_1.SuggestionRule.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], SuggestionsService);
//# sourceMappingURL=suggestions.service.js.map