import type { Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import type { AuthRequest, UserPayload } from "../models/auth.js";

export const authenticate = (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  const token = req.cookies?.login;

  if (!token) {
    return res.status(401).json({ message: "Ej inloggad" });
  }

  try {
    const payload = jwt.verify(
      token,
      process.env.JWT_SECRET || "secret",
    ) as UserPayload;

    req.user = payload;
    next();
  } catch {
    return res.status(401).json({ message: "Ogiltig token" });
  }
};
