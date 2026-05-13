export enum EventStatus {
  Draft = "DRAFT",
  Pending = "PENDING",
  Published = "PUBLISHED",
}

export interface EventEntity {
  id: number;
  title: string;
  description: string;
  capacity: number;
  reservedSeats: number;
  status: EventStatus;
  createdAt: Date;
  updatedAt: Date;
}
