
import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, MaxLength, MinLength, Matches, IsIn } from "class-validator";

export class CreateCenterDto {
    @ApiProperty()
    @IsString() @IsNotEmpty() @MinLength(3) @MaxLength(255)
    name!: string;

    @ApiProperty()
    @IsString() @IsNotEmpty() @Matches(/^\+998(33|50|55|77|88|90|91|93|94|95|97|98|99)\d{7}$/, { message: "telefon formati noto'g'ri! /^\\+998(33|50|55|77|88|90|91|93|94|95|97|98|99)\\d{7}$/ shunday formatda kiriting!" })
    phone!: string;

    @ApiProperty()
    @IsString() @IsNotEmpty() @MinLength(3) @MaxLength(255)
    password!: string
}

