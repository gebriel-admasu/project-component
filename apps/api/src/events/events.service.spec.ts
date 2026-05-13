import { BadRequestException, NotFoundException } from "@nestjs/common";
import { CreateEventDto } from "./dto/create-event.dto";
import { EventsService } from "./events.service";
import { EventStatus } from "./events.types";

describe("EventsService", () => {
  let service: EventsService;

  beforeEach(() => {
    service = new EventsService();
  });

  it("creates an event in draft state", () => {
    const dto: CreateEventDto = {
      title: "Tech Summit",
      description: "Annual conference",
      capacity: 100,
    };
    const event = service.create(dto);

    expect(event.id).toBe(1);
    expect(event.status).toBe(EventStatus.Draft);
    expect(event.reservedSeats).toBe(0);
  });

  it("moves through valid lifecycle transitions", () => {
    const event = service.create({
      title: "Concert Night",
      capacity: 10,
      description: "",
    });

    const pending = service.updateStatus(event.id, EventStatus.Pending);
    expect(pending.status).toBe(EventStatus.Pending);

    const published = service.updateStatus(event.id, EventStatus.Published);
    expect(published.status).toBe(EventStatus.Published);
  });

  it("rejects invalid lifecycle transitions", () => {
    const event = service.create({
      title: "Sports Event",
      capacity: 20,
      description: "",
    });

    expect(() => service.updateStatus(event.id, EventStatus.Published)).toThrow(
      BadRequestException,
    );
  });

  it("throws for unknown event id", () => {
    expect(() => service.updateStatus(404, EventStatus.Pending)).toThrow(
      NotFoundException,
    );
  });
});
