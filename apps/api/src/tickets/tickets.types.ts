export enum TicketStatus {
  Reserved = "RESERVED",
  Confirmed = "CONFIRMED",
  Cancelled = "CANCELLED",
}

export interface TicketEntity {
  id: number;
  eventId: number;
  attendeeName: string;
  status: TicketStatus;
  reservedAt: Date;
  updatedAt: Date;
}
