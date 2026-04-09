import type { Request } from "express";

export type UserPayload = {
  id: string;
  username: string;
  email: string;
};

export type AuthRequest = Request & {
  user?: UserPayload;
};
