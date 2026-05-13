import { ConflictException, NotFoundException } from "@nestjs/common";
import { EventsService } from "../events/events.service";
import { EventStatus } from "../events/events.types";
import { TicketsService } from "./tickets.service";
import { TicketStatus } from "./tickets.types";

describe("TicketsService", () => {
  let eventsService: EventsService;
  let ticketsService: TicketsService;

  beforeEach(() => {
    eventsService = new EventsService();
    ticketsService = new TicketsService(eventsService);
  });

  it("reserves a ticket for a published event", () => {
    const event = eventsService.create({
      title: "Reserve Test",
      description: "",
      capacity: 2,
    });
    eventsService.updateStatus(event.id, EventStatus.Pending);
    eventsService.updateStatus(event.id, EventStatus.Published);

    const ticket = ticketsService.reserve({
      eventId: event.id,
      attendeeName: "Surafel",
    });

    expect(ticket.status).toBe(TicketStatus.Reserved);
    expect(eventsService.getByIdOrThrow(event.id).reservedSeats).toBe(1);
  });

  it("prevents reservation when event is sold out", () => {
    const event = eventsService.create({
      title: "Sold Out Test",
      description: "",
      capacity: 1,
    });
    eventsService.updateStatus(event.id, EventStatus.Pending);
    eventsService.updateStatus(event.id, EventStatus.Published);

    ticketsService.reserve({ eventId: event.id, attendeeName: "First User" });

    expect(() =>
      ticketsService.reserve({ eventId: event.id, attendeeName: "Second User" }),
    ).toThrow(ConflictException);
  });

  it("confirms a reserved ticket", () => {
    const event = eventsService.create({
      title: "Confirm Test",
      description: "",
      capacity: 1,
    });
    eventsService.updateStatus(event.id, EventStatus.Pending);
    eventsService.updateStatus(event.id, EventStatus.Published);

    const ticket = ticketsService.reserve({
      eventId: event.id,
      attendeeName: "Confirm User",
    });

    const confirmed = ticketsService.confirm(ticket.id);
    expect(confirmed.status).toBe(TicketStatus.Confirmed);
  });

  it("cancels a ticket and releases seat capacity", () => {
    const event = eventsService.create({
      title: "Cancel Test",
      description: "",
      capacity: 1,
    });
    eventsService.updateStatus(event.id, EventStatus.Pending);
    eventsService.updateStatus(event.id, EventStatus.Published);

    const ticket = ticketsService.reserve({
      eventId: event.id,
      attendeeName: "Cancel User",
    });

    const cancelled = ticketsService.cancel(ticket.id);
    expect(cancelled.status).toBe(TicketStatus.Cancelled);
    expect(eventsService.getByIdOrThrow(event.id).reservedSeats).toBe(0);
  });

  it("throws when ticket id does not exist", () => {
    expect(() => ticketsService.confirm(999)).toThrow(NotFoundException);
  });
});
