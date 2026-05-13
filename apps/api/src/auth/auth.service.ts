import { Injectable, UnauthorizedException } from "@nestjs/common";
import { LoginDto } from "./dto/login.dto";
import { AuthUser } from "./auth.types";

@Injectable()
export class AuthService {
  private readonly users: AuthUser[] = [
    { id: 1, username: "attendee", password: "password123", role: "attendee" },
    { id: 2, username: "organizer", password: "password123", role: "organizer" },
    { id: 3, username: "admin", password: "password123", role: "admin" },
  ];

  login(dto: LoginDto): { user: Omit<AuthUser, "password"> } {
    const user = this.users.find(
      (candidate) =>
        candidate.username === dto.username && candidate.password === dto.password,
    );

    if (!user) {
      throw new UnauthorizedException("Invalid credentials");
    }

    const { password: _password, ...safeUser } = user;
    return {
      user: safeUser,
    };
  }
}
