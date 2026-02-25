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
Object.defineProperty(exports, "__esModule", { value: true });
exports.SuggestionRuleSchema = exports.SuggestionRule = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const create_activity_dto_1 = require("../../activities/dto/create-activity.dto");
let SuggestionRule = class SuggestionRule {
    isActive;
    targetCategory;
    condition;
    content;
    estimatedImpact;
};
exports.SuggestionRule = SuggestionRule;
__decorate([
    (0, mongoose_1.Prop)({ default: true }),
    __metadata("design:type", Boolean)
], SuggestionRule.prototype, "isActive", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, enum: create_activity_dto_1.ActivityCategory }),
    __metadata("design:type", String)
], SuggestionRule.prototype, "targetCategory", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object, required: true }),
    __metadata("design:type", Object)
], SuggestionRule.prototype, "condition", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object, required: true }),
    __metadata("design:type", Object)
], SuggestionRule.prototype, "content", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], SuggestionRule.prototype, "estimatedImpact", void 0);
exports.SuggestionRule = SuggestionRule = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], SuggestionRule);
exports.SuggestionRuleSchema = mongoose_1.SchemaFactory.createForClass(SuggestionRule);
//# sourceMappingURL=suggestion-rule.schema.js.map