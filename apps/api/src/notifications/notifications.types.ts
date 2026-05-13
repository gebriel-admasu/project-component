export enum NotificationStatus {
  Pending = "PENDING",
  Sent = "SENT",
}

export interface NotificationEntity {
  id: number;
  recipient: string;
  message: string;
  status: NotificationStatus;
  createdAt: Date;
  sentAt?: Date;
}
