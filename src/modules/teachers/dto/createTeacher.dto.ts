import { IsArray, IsDateString, IsEmail, IsEnum, IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, IsStrongPassword, Matches, MinLength } from "class-validator"
import { Gender, Roles } from "../../../../generated/prisma/enums.js"
import { ApiProperty } from "@nestjs/swagger"
import { Transform, Type } from "class-transformer"

export class CreateTeacherDto {

    @ApiProperty()
    @IsString()
    fullname!: string

    @ApiProperty()
    @IsString()  @Matches(/^\+998(33|50|55|77|88|90|91|93|94|95|97|98|99)\d{7}$/, { message: "telefon formati noto'g'ri! /^\\+998(33|50|55|77|88|90|91|93|94|95|97|98|99)\\d{7}$/ shunday formatda kiriting!" })
    phone!: string

    @ApiProperty()
    @IsEmail()
    email: string

    @ApiProperty()
    @IsDateString()
    birthdate!: Date

    @ApiProperty()
    @IsEnum(Gender)
    gender!:Gender

    @ApiProperty()
    @IsString() @MinLength(6)
    password!: string

    @ApiProperty({type:[Number],required:false,example:[1,2]})
    @IsOptional()
    @Transform(({value}) => {
        if(value === undefined || value === null || value=== ""){
            return undefined;
        }

        const values = Array.isArray(value) ? value : String(value).split(",");
        return values.map((item) => Number(String(item.trim())))
            
    })
    @IsArray()
    @IsInt({each:true})
    groupIds?:number[]

    @ApiProperty()
    @Type(() => Number)
    @IsInt()
    branch_id!: number
}
