import { ApiProperty } from "@nestjs/swagger";
import { IsArray, IsDateString, IsEnum, IsIn, IsInt, IsNotEmpty, IsOptional, IsString, Matches, MinLength } from "class-validator";
import { Gender } from "../../../../generated/prisma/enums.js";
import { Transform, Type } from "class-transformer";

export class CreateStudentDto {
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    fullname!: string

    @ApiProperty()
    @IsString() @Matches(/^\+998(33|50|55|77|88|90|91|93|94|95|97|98|99)\d{7}$/, { message: "telefon formati noto'g'ri! /^\\+998(33|50|55|77|88|90|91|93|94|95|97|98|99)\\d{7}$/ shunday formatda kiriting!" })
    @IsNotEmpty()
    phone!: string

    @ApiProperty()
    @IsString()
    email!: string

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    @MinLength(6)
    password!: string

    @ApiProperty()
    @IsDateString()
    birthdate!: Date

    @ApiProperty()
    @IsEnum(Gender)
    gender!: Gender

    @ApiProperty()
    @IsString()
    photo!: string

    @ApiProperty({ type: [Number], required: false, example: [1, 2] })
    @IsOptional()
    @Transform(({ value }) => {
        if (value === undefined || value === null || value === "") {
            return undefined;
        }

        const values = Array.isArray(value) ? value : String(value).split(",");
        return values.map((item) => Number(String(item.trim())))

    })
    @IsArray()
    @IsInt({ each: true })
    groupIds?: number[]

    @ApiProperty()
    @Type(() => Number)
    @IsInt()
    branch_id!: number





}