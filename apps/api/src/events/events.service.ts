import {
  Injectable,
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
}
