import { createApp } from "../app";
import request from "supertest";
import { prisma } from "../lib/prisma";

const app = createApp();

beforeEach(async () => {
  await prisma.click.deleteMany();
  await prisma.url.deleteMany();
  await prisma.user.deleteMany();
});

afterAll(async () => {
  await prisma.$disconnect();
});

describe("POST auht/register", () => {
  it("should register a new user", async () => {
    const res = await request(app)
      .post("/auth/register")
      .send({ email: "new@test.com", password: "123456" });

    expect(res.status).toBe(201);
    expect(res.body.status).toBe("ok");
    expect(res.body.user.email).toBe("new@test.com");
    expect(res.body.user.password).toBeUndefined();
  });

  it("should reject an invalid email", async () => {
    const res = await request(app).post("/auth/register").send({
      email: "not-email-valid",
      password: "123456",
    });

    expect(res.status).toBe(400);
    expect(res.body.errors[0].field).toBe("email");
  });

  it("should reject a duplicated email", async () => {
    await request(app).post("/auth/register").send({
      email: "new@test.com",
      password: "123456",
    });

    const res = await request(app).post("/auth/register").send({
      email: "new@test.com",
      password: "123456",
    });

    expect(res.status).toBe(409);
  });
});
