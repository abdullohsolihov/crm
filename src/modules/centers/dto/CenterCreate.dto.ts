
import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";

export class CreateCenterDto {
    @ApiProperty()
    @IsString() @IsNotEmpty() @MinLength(3) @MaxLength(255)
    name!: string;

}

