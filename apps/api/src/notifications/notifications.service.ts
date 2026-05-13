import { Injectable } from "@nestjs/common";
import { CreateNotificationDto } from "./dto/create-notification.dto";
import { NotificationEntity, NotificationStatus } from "./notifications.types";

@Injectable()
export class NotificationsService {
  private readonly queue: NotificationEntity[] = [];
  private nextId = 1;

  enqueue(dto: CreateNotificationDto): NotificationEntity {
    const notification: NotificationEntity = {
      id: this.nextId++,
      recipient: dto.recipient,
      message: dto.message,
      status: NotificationStatus.Pending,
      createdAt: new Date(),
    };

    this.queue.push(notification);
    return notification;
  }

  getPending(): NotificationEntity[] {
    return this.queue.filter(
      (notification) => notification.status === NotificationStatus.Pending,
    );
  }
}
