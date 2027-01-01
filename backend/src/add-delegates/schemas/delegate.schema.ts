import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

// Document type
export type DelegateDocument = HydratedDocument<Delegate>;

// Participant categories
export enum ParticipantType {
    DELEGATE = "Delegate",
    SPECIAL_GUEST = "Special Guest",
    ATTENDEE = "Attendee",
    SPOT = "Spot",
}

// Individual day meal preferences
@Schema({ _id: false })
class DayMeals {
    @Prop({ type: Boolean, default: false })
    lunch: boolean;

    @Prop({ type: Boolean, default: false })
    dinner: boolean;
}

const DayMealsSchema = SchemaFactory.createForClass(DayMeals);

// All three days
@Schema({ _id: false })
class Meals {
    @Prop({ type: DayMealsSchema, default: () => ({}) })
    day1: DayMeals;

    @Prop({ type: DayMealsSchema, default: () => ({}) })
    day2: DayMeals;

    @Prop({ type: DayMealsSchema, default: () => ({}) })
    day3: DayMeals;
}

const MealsSchema = SchemaFactory.createForClass(Meals);

// Main Delegate Schema
@Schema({ timestamps: true })
export class Delegate {
    @Prop({ required: true, unique: true, trim: true })
    registrationId: string;

    @Prop({
        required: true,
        enum: ParticipantType,
    })
    participantType: ParticipantType;

    @Prop({ required: true, trim: true })
    name: string;

    @Prop({ trim: true, lowercase: true })
    email?: string;

    @Prop({ trim: true })
    phone?: string;

    @Prop({ trim: true })
    organization?: string;

    @Prop({ required: true, trim: true })
    citizenship: string;

    @Prop({ type: MealsSchema, default: () => ({}) })
    meals: Meals;

    @Prop({ type: Boolean, default: false })
    kitbagAllowed: boolean;

    @Prop({ type: Boolean, default: false })
    certificateEligible: boolean;
}

export const DelegateSchema = SchemaFactory.createForClass(Delegate);

// Registration ID counter schema
@Schema({ collection: "registration_counters" })
export class RegistrationCounter {
    @Prop({ required: true, unique: true })
    participantType: string;

    @Prop({ required: true, default: 0 })
    sequence: number;
}

export const RegistrationCounterSchema =
    SchemaFactory.createForClass(RegistrationCounter);
