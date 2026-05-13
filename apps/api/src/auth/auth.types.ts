export type AuthRole = "attendee" | "organizer" | "admin";

export interface AuthUser {
  id: number;
  username: string;
  password: string;
  role: AuthRole;
}

export interface AuthSession {
  token: string;
  userId: number;
  username: string;
  role: AuthRole;
  createdAt: Date;
}
