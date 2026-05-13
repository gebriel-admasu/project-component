export enum TicketStatus {
  Reserved = "RESERVED",
}

export interface TicketEntity {
  id: number;
  eventId: number;
  attendeeName: string;
  status: TicketStatus;
  reservedAt: Date;
  updatedAt: Date;
}
