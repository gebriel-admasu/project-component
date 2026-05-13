import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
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

  list(status?: NotificationStatus): NotificationEntity[] {
    if (!status) {
      return [...this.queue];
    }

    return this.queue.filter((notification) => notification.status === status);
  }

  markSent(id: number): NotificationEntity {
    const notification = this.queue.find((candidate) => candidate.id === id);
    if (!notification) {
      throw new NotFoundException(`Notification ${id} not found`);
    }

    if (notification.status === NotificationStatus.Sent) {
      throw new BadRequestException("Notification is already sent");
    }

    notification.status = NotificationStatus.Sent;
    notification.sentAt = new Date();
    return notification;
  }
}
