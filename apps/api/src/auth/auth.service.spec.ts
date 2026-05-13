import { UnauthorizedException } from "@nestjs/common";
import { AuthService } from "./auth.service";

describe("AuthService", () => {
  let service: AuthService;

  beforeEach(() => {
    service = new AuthService();
  });

  it("logs in with valid credentials", () => {
    const response = service.login({
      username: "attendee",
      password: "password123",
    });

    expect(response.sessionToken).toBeDefined();
    expect(response.user).toEqual({
      id: 1,
      username: "attendee",
      role: "attendee",
    });
  });

  it("rejects invalid credentials", () => {
    expect(() =>
      service.login({
        username: "attendee",
        password: "wrong-password",
      }),
    ).toThrow(UnauthorizedException);
  });

  it("returns a session for a valid token", () => {
    const login = service.login({
      username: "organizer",
      password: "password123",
    });

    const session = service.getSession(login.sessionToken);
    expect(session.username).toBe("organizer");
    expect(session.role).toBe("organizer");
  });

  it("throws when session token is missing", () => {
    expect(() => service.getSession(undefined)).toThrow(UnauthorizedException);
  });

  it("throws when session token is invalid", () => {
    expect(() => service.getSession("invalid-token")).toThrow(UnauthorizedException);
  });
});
