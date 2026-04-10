import { NextFunction, Request, Response } from "express";
import { UnauthorizedError } from "../errors/AppError";
import jwt from "jsonwebtoken";

export interface AuthRequest extends Request {
  userId?: string;
  email?: string;
}

export function authenticate(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    throw new UnauthorizedError("Token required");
  }

  const token = authHeader.split(" ")[1];

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET!) as {
      userId: string;
      email: string;
    };

    req.userId = payload.userId;
    req.email = payload.email;

    next();
  } catch (error) {
    throw new UnauthorizedError("Token is invalid or it already expired");
  }
}
