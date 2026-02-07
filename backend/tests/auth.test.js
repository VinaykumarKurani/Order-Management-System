jest.setTimeout(15000);
const request = require("supertest");
const app = require("../src/app");
const mongoose = require("mongoose");

describe("Auth APIs", () => {
  const user = {
    name: "Test User",
    email: "test@example.com",
    password: "password123",
  };

  it("should register a user", async () => {
    const res = await request(app).post("/api/auth/register").send(user);

    expect(res.statusCode).toBe(201);
    expect(res.body.token).toBeDefined();
  });

  it("should login a user", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: user.email,
      password: user.password,
    });

    expect(res.statusCode).toBe(200);
    expect(res.body.token).toBeDefined();
  });

  it("should not login with wrong password", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: user.email,
      password: "wrongpassword",
    });

    expect(res.statusCode).toBe(401);
  });

  it("should not register without email", async () => {
    const res = await request(app).post("/api/auth/register").send({
      name: "No Email User",
      password: "password123",
    });

    expect(res.statusCode).toBe(400);
  });
});
