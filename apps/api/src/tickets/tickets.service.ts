import { Injectable } from "@nestjs/common";
import { EventsService } from "../events/events.service";
import { ReserveTicketDto } from "./dto/reserve-ticket.dto";
import { TicketEntity, TicketStatus } from "./tickets.types";

@Injectable()
export class TicketsService {
  private readonly tickets: TicketEntity[] = [];
  private nextId = 1;

  constructor(private readonly eventsService: EventsService) {}

  reserve(dto: ReserveTicketDto): TicketEntity {
    this.eventsService.reserveSeat(dto.eventId);

    const now = new Date();
    const ticket: TicketEntity = {
      id: this.nextId++,
      eventId: dto.eventId,
      attendeeName: dto.attendeeName,
      status: TicketStatus.Reserved,
      reservedAt: now,
      updatedAt: now,
    };

    this.tickets.push(ticket);
    return ticket;
  }
}
