import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { ActivityCategory } from '../../activities/dto/create-activity.dto';

export type SuggestionRuleDocument = SuggestionRule & Document;

@Schema({ timestamps: true })
export class SuggestionRule {
    @Prop({ default: true })
    isActive: boolean;

    @Prop({ required: true, enum: ActivityCategory })
    targetCategory: string;

    @Prop({ type: Object, required: true })
    condition: {
        metric: 'PERCENTAGE_OF_TOTAL' | 'ABSOLUTE_VALUE';
        operator: 'GREATER_THAN' | 'LESS_THAN';
        threshold: number;
    };

    @Prop({ type: Object, required: true })
    content: {
        title: string;
        description: string;
        iconType: string;
        actionUrl: string;
    };

    @Prop({ default: 0 })
    estimatedImpact: number;
}

export const SuggestionRuleSchema = SchemaFactory.createForClass(SuggestionRule);
