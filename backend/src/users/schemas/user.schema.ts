import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {
    @Prop({ required: true, unique: true })
    email: string;

    @Prop({ required: false })
    password?: string; // Optional if logging in via Web3 solely

    @Prop({ required: true })
    name: string;

    @Prop({ default: '' })
    avatar: string;

    @Prop({ default: 1500 }) // Default target (e.g., kg CO2/month)
    monthlyTarget: number;

    @Prop({ default: 0 })
    totalEmissions: number;

    @Prop({ default: 0 })
    totalOffsets: number;

    @Prop({ unique: true, sparse: true }) // Allows nulls but must be unique if present
    walletAddress?: string;

    @Prop({ default: 'USER', enum: ['USER', 'ADMIN'] })
    role: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
