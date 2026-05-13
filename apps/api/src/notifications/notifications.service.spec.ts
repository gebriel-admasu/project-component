import { BadRequestException, NotFoundException } from "@nestjs/common";
import { NotificationsService } from "./notifications.service";
import { NotificationStatus } from "./notifications.types";

describe("NotificationsService", () => {
  let service: NotificationsService;

  beforeEach(() => {
    service = new NotificationsService();
  });

  it("enqueues notifications as pending", () => {
    const notification = service.enqueue({
      recipient: "user-1",
      message: "Ticket reserved",
    });

    expect(notification.status).toBe(NotificationStatus.Pending);
    expect(service.getPending()).toHaveLength(1);
  });

  it("marks a notification as sent", () => {
    const notification = service.enqueue({
      recipient: "user-2",
      message: "Ticket confirmed",
    });

    const updated = service.markSent(notification.id);
    expect(updated.status).toBe(NotificationStatus.Sent);
    expect(updated.sentAt).toBeDefined();
  });

  it("filters notifications by status", () => {
    const pending = service.enqueue({
      recipient: "user-3",
      message: "Pending item",
    });
    const sent = service.enqueue({
      recipient: "user-4",
      message: "Will become sent",
    });
    service.markSent(sent.id);

    const pendingOnly = service.list(NotificationStatus.Pending);
    const sentOnly = service.list(NotificationStatus.Sent);

    expect(pendingOnly.map((item) => item.id)).toEqual([pending.id]);
    expect(sentOnly.map((item) => item.id)).toEqual([sent.id]);
  });

  it("throws for missing notification id", () => {
    expect(() => service.markSent(321)).toThrow(NotFoundException);
  });

  it("throws for invalid sent update when already sent", () => {
    const notification = service.enqueue({
      recipient: "user-5",
      message: "Already sent case",
    });
    service.markSent(notification.id);

    expect(() => service.markSent(notification.id)).toThrow(BadRequestException);
  });
});
