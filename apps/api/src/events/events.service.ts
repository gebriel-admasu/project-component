import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { CreateEventDto } from "./dto/create-event.dto";
import { EventEntity, EventStatus } from "./events.types";

@Injectable()
export class EventsService {
  private readonly events: EventEntity[] = [];
  private nextId = 1;

  create(dto: CreateEventDto): EventEntity {
    const now = new Date();
    const event: EventEntity = {
      id: this.nextId++,
      title: dto.title,
      description: dto.description ?? "",
      capacity: dto.capacity,
      reservedSeats: 0,
      status: EventStatus.Draft,
      createdAt: now,
      updatedAt: now,
    };

    this.events.push(event);
    return event;
  }

  findAll(): EventEntity[] {
    return [...this.events];
  }

  updateStatus(id: number, nextStatus: EventStatus): EventEntity {
    const event = this.getByIdOrThrow(id);
    if (!this.isValidTransition(event.status, nextStatus)) {
      throw new BadRequestException(
        `Invalid status transition from ${event.status} to ${nextStatus}`,
      );
    }

    event.status = nextStatus;
    event.updatedAt = new Date();
    return event;
  }

  getByIdOrThrow(id: number): EventEntity {
    const event = this.events.find((candidate) => candidate.id === id);
    if (!event) {
      throw new NotFoundException(`Event ${id} not found`);
    }

    return event;
  }

  reserveSeat(eventId: number): EventEntity {
    const event = this.getByIdOrThrow(eventId);
    if (event.status !== EventStatus.Published) {
      throw new BadRequestException("Only published events can accept reservations");
    }

    if (event.reservedSeats >= event.capacity) {
      throw new ConflictException("Event capacity is full");
    }

    event.reservedSeats += 1;
    event.updatedAt = new Date();
    return event;
  }

  releaseSeat(eventId: number): EventEntity {
    const event = this.getByIdOrThrow(eventId);
    event.reservedSeats = Math.max(0, event.reservedSeats - 1);
    event.updatedAt = new Date();
    return event;
  }

  private isValidTransition(current: EventStatus, next: EventStatus): boolean {
    const transitions: Record<EventStatus, EventStatus[]> = {
      [EventStatus.Draft]: [EventStatus.Pending],
      [EventStatus.Pending]: [EventStatus.Published],
      [EventStatus.Published]: [],
    };

    return transitions[current].includes(next);
  }
}
