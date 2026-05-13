import { IsEnum } from "class-validator";
import { EventStatus } from "../events.types";

export class UpdateEventStatusDto {
  @IsEnum(EventStatus)
  status!: EventStatus;
}
