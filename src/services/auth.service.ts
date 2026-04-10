import bcrypt from "bcryptjs";
import { AppError, UnauthorizedError } from "../errors/AppError";
import { prisma } from "../lib/prisma";
import jwt from "jsonwebtoken";
import { StringValue } from "ms";

export async function register(email: string, password: string) {
  const existing = await prisma.user.findUnique({
    where: { email },
  });

  if (existing) throw new AppError("Email already registered", 409);

  const hashed = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      email,
      password: hashed,
    },
  });

  return {
    id: user.id,
    email: user.email,
    createdAt: user.createdAt,
  };
}

export async function login(email: string, password: string) {
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) throw new UnauthorizedError("Invalid credentials");

  const valid = await bcrypt.compare(password, user.password);

  if (!valid) throw new UnauthorizedError("Invalid credentials");

  const token = jwt.sign(
    { userId: user.id, email: user.email },
    process.env.JWT_SECRET!,
    { expiresIn: (process.env.JWT_EXPIRES_IN ?? "7d") as StringValue },
  );

  return { token, user: { id: user.id, email: user.email } };
}
