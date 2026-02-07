const request = require("supertest");
const app = require("../src/app");
const mongoose = require("mongoose");
jest.setTimeout(15000);

describe("Health Check API", () => {
  afterAll(async () => {
    await mongoose.connection.close();
  });

  it("should return API running status", async () => {
    const res = await request(app).get("/api/health");

    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("OK");
  });
});
