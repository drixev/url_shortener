import { NextFunction, Request, Response } from "express";
import z from "zod";
import { login, register } from "../services/auth.service";

const authSchema = z.object({
  email: z.email({ message: "Invalid email" }),
  password: z.string().min(6, { message: "Minum 6 characters" }),
});

export async function registerHandler(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { email, password } = authSchema.parse(req.body);

    const user = await register(email, password);

    res.status(201).json({ status: "ok", user });
  } catch (err) {
    next(err);
  }
}

export async function loginHandler(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { email, password } = authSchema.parse(req.body);
    const result = await login(email, password);

    res.json({ status: "ok", ...result });
  } catch (error) {
    next(error);
  }
}
