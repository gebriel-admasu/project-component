import { IsInt, IsString, MaxLength, Min, MinLength } from "class-validator";

export class ReserveTicketDto {
  @IsInt()
  @Min(1)
  eventId!: number;

  @IsString()
  @MinLength(2)
  @MaxLength(120)
  attendeeName!: string;
}
