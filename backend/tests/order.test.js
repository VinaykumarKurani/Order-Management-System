const request = require("supertest");
const app = require("../src/app");

let token;
let orderId;

beforeAll(async () => {
  const res = await request(app).post("/api/auth/register").send({
    name: "Order User",
    email: "order@test.com",
    password: "password123",
  });

  token = res.body.token;
});

describe("Order APIs", () => {
  it("should create an order", async () => {
    const res = await request(app)
      .post("/api/orders")
      .set("Authorization", `Bearer ${token}`)
      .send({
        items: [
          {
            menuItemId: "000000000000000000000000",
            name: "Pizza",
            price: 299,
            quantity: 2,
          },
        ],
        deliveryDetails: {
          name: "Vinay",
          address: "Bangalore",
          phone: "9999999999",
        },
      });

    expect(res.statusCode).toBe(201);
    orderId = res.body._id;
  });

  it("should fetch my orders", async () => {
    const res = await request(app)
      .get("/api/orders")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
  });

  it("should fetch single order", async () => {
    const res = await request(app)
      .get(`/api/orders/${orderId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
  });

  it("should not create order with empty items", async () => {
    const res = await request(app)
      .post("/api/orders")
      .set("Authorization", `Bearer ${token}`)
      .send({
        items: [],
        deliveryDetails: {
          name: "Vinay",
          address: "Bangalore",
          phone: "9999999999",
        },
      });

    expect(res.statusCode).toBe(400);
  });

  it("should not create order without auth token", async () => {
    const res = await request(app)
      .post("/api/orders")
      .send({
        items: [{ name: "Pizza", price: 299, quantity: 1 }],
      });

    expect(res.statusCode).toBe(401);
  });
});
