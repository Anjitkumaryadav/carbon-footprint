import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { ActivityCategory } from '../dto/create-activity.dto';

export type ActivityDocument = Activity & Document;

@Schema({ timestamps: true })
export class Activity {
    @Prop({ type: Types.ObjectId, ref: 'User', required: true, index: true })
    userId: string;

    @Prop({ required: true, index: true })
    date: Date;

    @Prop({ required: true, enum: ActivityCategory })
    category: string;

    @Prop({ required: true })
    subCategory: string; // e.g. CAR_PETROL

    @Prop({ required: true })
    value: number; // The user input value (distance, kwh)

    @Prop({ required: true })
    carbonEmitted: number; // Calculated CO2e value before saving
}

export const ActivitySchema = SchemaFactory.createForClass(Activity);
