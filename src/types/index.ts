export type UserRole = "user" | "admin";

export interface JwtPayload {
  userId: string;
  iat?: number;
  exp?: number;
}
