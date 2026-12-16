import { IsString, IsNotEmpty, MinLength, MaxLength, Matches, IsNumber } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class ForgetPasswordDto {
    @ApiProperty({ example: process.env.SUPERADMIN_PHONE })
    @IsString() @IsNotEmpty() @Matches(/^\+998(33|50|55|77|88|90|91|93|94|95|97|98|99)\d{7}$/, { message: "telefon formati noto'g'ri! /^\\+998(33|50|55|77|88|90|91|93|94|95|97|98|99)\\d{7}$/ shunday formatda kiriting!" })
    phone!: string;

    @ApiProperty({ example: process.env.SUPERADMIN_PASSWORD })
    @IsString() @IsNotEmpty() @MinLength(3) @MaxLength(255)
    newPassword!: string

    @ApiProperty()
    @IsNumber()
    code!:number
}

export class SendOtpDto {
    @ApiProperty()
    @IsString() @IsNotEmpty() @Matches(/^\+998(33|50|55|77|88|90|91|93|94|95|97|98|99)\d{7}$/, { message: "telefon formati noto'g'ri! /^\\+998(33|50|55|77|88|90|91|93|94|95|97|98|99)\\d{7}$/ shunday formatda kiriting!" })
    phone!: string;
}