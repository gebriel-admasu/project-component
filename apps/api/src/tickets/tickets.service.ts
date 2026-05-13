import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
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

  confirm(id: number): TicketEntity {
    const ticket = this.getByIdOrThrow(id);
    if (ticket.status !== TicketStatus.Reserved) {
      throw new ConflictException("Only reserved tickets can be confirmed");
    }

    ticket.status = TicketStatus.Confirmed;
    ticket.updatedAt = new Date();
    return ticket;
  }

  cancel(id: number): TicketEntity {
    const ticket = this.getByIdOrThrow(id);
    if (ticket.status === TicketStatus.Cancelled) {
      throw new ConflictException("Ticket is already cancelled");
    }

    this.eventsService.releaseSeat(ticket.eventId);
    ticket.status = TicketStatus.Cancelled;
    ticket.updatedAt = new Date();
    return ticket;
  }

  private getByIdOrThrow(id: number): TicketEntity {
    const ticket = this.tickets.find((candidate) => candidate.id === id);
    if (!ticket) {
      throw new NotFoundException(`Ticket ${id} not found`);
    }

    return ticket;
  }
}
