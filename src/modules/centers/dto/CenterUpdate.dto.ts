import { PartialType } from "@nestjs/swagger";
import { CreateCenterDto } from "./CenterCreate.dto.js";

export class UpdataCenterDto extends PartialType(CreateCenterDto) {}