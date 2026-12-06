import { ApiProperty } from "@nestjs/swagger";
import { IsInt, IsNumber, IsPositive, IsString, MaxLength } from "class-validator";

export class CreateRomDto {
    @ApiProperty() @IsString() @MaxLength(30)
    name!: string;

    @ApiProperty() @IsNumber() @IsPositive() @IsInt()
    capasity!: number;


}