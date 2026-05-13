import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from "@nestjs/common";
import { CreateNotificationDto } from "./dto/create-notification.dto";
import { NotificationsService } from "./notifications.service";
import { NotificationStatus } from "./notifications.types";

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

  @Get()
  list(@Query("status") status?: string) {
    if (!status) {
      return this.notificationsService.list();
    }

    const normalized = status.toUpperCase();
    if (normalized === NotificationStatus.Pending) {
      return this.notificationsService.list(NotificationStatus.Pending);
    }

    if (normalized === NotificationStatus.Sent) {
      return this.notificationsService.list(NotificationStatus.Sent);
    }

    return this.notificationsService.list();
  }

  @Patch(":id/sent")
  markSent(@Param("id", ParseIntPipe) id: number) {
    return this.notificationsService.markSent(id);
  }
}
