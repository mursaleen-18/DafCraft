import { Type, Transform } from "class-transformer";

import {
    IsBoolean,
    IsEmail,
    IsEnum,
    IsNotEmpty,
    IsObject,
    IsOptional,
    IsString,
    ValidateNested,
} from "class-validator";

import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

import { ParticipantType } from "../schemas/delegate.schema.js";

// Individual day's meals
export class DayMealsDto {
    @ApiPropertyOptional({ default: false })
    @IsOptional()
    @IsBoolean()
    lunch?: boolean;

    @ApiPropertyOptional({ default: false })
    @IsOptional()
    @IsBoolean()
    dinner?: boolean;
}

// All three days
export class MealsDto {
    @ApiPropertyOptional({ type: DayMealsDto })
    @IsOptional()
    @ValidateNested()
    @Type(() => DayMealsDto)
    day1?: DayMealsDto;

    @ApiPropertyOptional({ type: DayMealsDto })
    @IsOptional()
    @ValidateNested()
    @Type(() => DayMealsDto)
    day2?: DayMealsDto;

    @ApiPropertyOptional({ type: DayMealsDto })
    @IsOptional()
    @ValidateNested()
    @Type(() => DayMealsDto)
    day3?: DayMealsDto;
}

// Main Create Delegate DTO
export class CreateDelegateDto {
    @ApiProperty({
        enum: ParticipantType,
        example: ParticipantType.DELEGATE,
    })
    @IsEnum(ParticipantType)
    participantType: ParticipantType;

    @ApiProperty({ example: "Rahul Sharma" })
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiPropertyOptional({ example: "rahul@example.com" })
    @IsOptional()
    @Transform(({ value }) =>
        typeof value === "string" && value.trim() === "" ? undefined : value,
    )
    @IsEmail()
    email?: string;

    @ApiPropertyOptional({ example: "9876543210" })
    @IsOptional()
    @Transform(({ value }) =>
        typeof value === "string" && value.trim() === "" ? undefined : value,
    )
    @IsString()
    phone?: string;

    @ApiPropertyOptional({ example: "ABC Technologies" })
    @IsOptional()
    @Transform(({ value }) =>
        typeof value === "string" && value.trim() === "" ? undefined : value,
    )
    @IsString()
    organization?: string;

    @ApiProperty({ example: "Indian" })
    @IsString()
    @IsNotEmpty()
    citizenship: string;

    @ApiPropertyOptional({ type: MealsDto })
    @IsOptional()
    @IsObject()
    @ValidateNested()
    @Type(() => MealsDto)
    meals?: MealsDto;

    @ApiPropertyOptional({ default: false })
    @IsOptional()
    @IsBoolean()
    kitbagAllowed?: boolean;

    @ApiPropertyOptional({ default: false })
    @IsOptional()
    @IsBoolean()
    certificateEligible?: boolean;
}
