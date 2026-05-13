import {
  Body,
  Controller,
  Get,
  Post,
} from "@nestjs/common";
import { CreateNotificationDto } from "./dto/create-notification.dto";
import { NotificationsService } from "./notifications.service";

@Controller("notifications")
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @Post()
  create(@Body() dto: CreateNotificationDto) {
    return this.notificationsService.enqueue(dto);
  }

  @Get("pending")
  pending() {
    return this.notificationsService.getPending();
  }
}
