import { ApiProperty } from "@nestjs/swagger";
import { IsIn, IsNotEmpty, IsNumber, IsString, Matches, MaxLength, MinLength } from "class-validator";

export class CreateBranchDto {
    @ApiProperty()
    @IsString() @MinLength(3) @MaxLength(29)
    name!: string;

    @ApiProperty()
    @IsString() @IsNotEmpty() @Matches(/^\+998(33|50|55|77|88|90|91|93|94|95|97|98|99)\d{7}$/, { message: "telefon formati noto'g'ri! /^\\+998(33|50|55|77|88|90|91|93|94|95|97|98|99)\\d{7}$/ shunday formatda kiriting!" })
    phone!: string;

    @ApiProperty()
    @IsString()
    address!: string;
}
