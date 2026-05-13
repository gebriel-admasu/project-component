export type AuthRole = "attendee" | "organizer" | "admin";

export interface AuthUser {
  id: number;
  username: string;
  password: string;
  role: AuthRole;
}
