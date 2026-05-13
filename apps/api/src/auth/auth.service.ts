import { Injectable, UnauthorizedException } from "@nestjs/common";
import { randomUUID } from "crypto";
import { LoginDto } from "./dto/login.dto";
import { AuthSession, AuthUser } from "./auth.types";

@Injectable()
export class AuthService {
  private readonly users: AuthUser[] = [
    { id: 1, username: "attendee", password: "password123", role: "attendee" },
    { id: 2, username: "organizer", password: "password123", role: "organizer" },
    { id: 3, username: "admin", password: "password123", role: "admin" },
  ];

  private readonly sessions = new Map<string, AuthSession>();

  login(dto: LoginDto): { sessionToken: string; user: Omit<AuthUser, "password"> } {
    const user = this.users.find(
      (candidate) =>
        candidate.username === dto.username && candidate.password === dto.password,
    );

    if (!user) {
      throw new UnauthorizedException("Invalid credentials");
    }

    const token = randomUUID();
    this.sessions.set(token, {
      token,
      userId: user.id,
      username: user.username,
      role: user.role,
      createdAt: new Date(),
    });

    const { password: _password, ...safeUser } = user;
    return {
      sessionToken: token,
      user: safeUser,
    };
  }

  getSession(sessionToken?: string): AuthSession {
    if (!sessionToken) {
      throw new UnauthorizedException("Missing session token");
    }

    const session = this.sessions.get(sessionToken);
    if (!session) {
      throw new UnauthorizedException("Invalid session token");
    }

    return session;
  }
}
