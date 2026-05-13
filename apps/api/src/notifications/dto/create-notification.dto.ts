import { IsString, MaxLength, MinLength } from "class-validator";

export class CreateNotificationDto {
  @IsString()
  @MinLength(2)
  @MaxLength(120)
  recipient!: string;

  @IsString()
  @MinLength(2)
  @MaxLength(500)
  message!: string;
}
