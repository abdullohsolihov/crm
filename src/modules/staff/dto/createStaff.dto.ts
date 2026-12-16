import { IsDateString, IsEmail, IsEnum, IsInt, IsNotEmpty, IsNumber, IsString, IsStrongPassword, Matches, MinLength } from "class-validator"
import { Roles } from "../../../../generated/prisma/enums.js"
import { ApiProperty } from "@nestjs/swagger"
import { Type } from "class-transformer"

export class CreateStaffDto {

    @ApiProperty()
    @IsString()
    fullname!: string

    @ApiProperty()
    @IsEnum(Roles)
    role!: Roles

    @ApiProperty()
    @IsString()  @Matches(/^\+998(33|50|55|77|88|90|91|93|94|95|97|98|99)\d{7}$/, { message: "telefon formati noto'g'ri! /^\\+998(33|50|55|77|88|90|91|93|94|95|97|98|99)\\d{7}$/ shunday formatda kiriting!" })
    phone!: string

    @ApiProperty()
    @IsEmail()
    email: string

    @ApiProperty()
    @IsDateString()
    birthday!: Date

    @ApiProperty()
    @IsString() @MinLength(6)
    password!: string

    @ApiProperty()
    @Type(() => Number)
    @IsInt()
    branch_id!: number
}
