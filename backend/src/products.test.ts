import request from "supertest";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { docClient, GetCommand, PutCommand, QueryCommand, UpdateCommand, DeleteCommand } from "./database/dynamoClient";
import app from "./app";

vi.hoisted(() => {
  process.env.COGNITO_USER_POOL_ID = "test-pool";
  process.env.COGNITO_CLIENT_ID = "test-client";
  process.env.PRODUCTS_TABLE = "test-products";
  process.env.BLOGS_TABLE = "test-blogs";
  process.env.ORDERS_TABLE = "test-orders";
});

vi.mock("jose", () => ({
  createRemoteJWKSet: vi.fn(),
  jwtVerify: vi.fn(),
}));

const send = vi.spyOn(docClient, "send");
const owner = "owner-1";
const item = { userId: owner, productId: "product-1", name: "Pen", description: "Blue", price: 250, createdAt: "2026-01-01" };
const token = { Authorization: "Bearer test-token" };

describe("Versioned API", () => {
  beforeEach(() => {
    send.mockReset();
    vi.mocked(createRemoteJWKSet).mockReset();
    vi.mocked(jwtVerify).mockReset();
    vi.mocked(jwtVerify).mockResolvedValue({ payload: { sub: owner, email: "owner@example.com", token_use: "id", exp: Math.floor(Date.now() / 1000) + 3600 }, protectedHeader: { alg: "RS256" } } as Awaited<ReturnType<typeof jwtVerify>>);
  });

  it("requires authentication on both the original and versioned task paths and new resource paths", async () => {
    for (const path of ["/tasks", "/api/v1/tasks", "/api/v1/products", "/api/v1/users/me", "/api/v1/blogs", "/api/v1/orders"]) {
      expect((await request(app).get(path)).status).toBe(401);
    }
    expect(send).not.toHaveBeenCalled();
  });

  it("returns the verified user without querying DynamoDB", async () => {
    const response = await request(app).get("/api/v1/users/me").set(token);
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ id: owner, email: "owner@example.com" });
    expect(send).not.toHaveBeenCalled();
  });

  it("queries all pages for the verified owner", async () => {
    const nextKey = { userId: owner, productId: "product-1" };
    send.mockResolvedValueOnce({ Items: [item], LastEvaluatedKey: nextKey } as never);
    send.mockResolvedValueOnce({ Items: [] } as never);
    const response = await request(app).get("/api/v1/products?userId=other").set(token);
    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({ data: [{ id: "product-1", userId: owner }], total: 1 });
    expect(send.mock.calls[0][0]).toBeInstanceOf(QueryCommand);
    expect(send.mock.calls[0][0].input).toMatchObject({ TableName: "test-products", ExpressionAttributeValues: { ":uid": owner } });
    expect(send.mock.calls[1][0].input).toMatchObject({ ExclusiveStartKey: nextKey });
  });

  it("validates creation and ignores an owner supplied by the browser", async () => {
    expect((await request(app).post("/api/v1/products").set(token).send({ name: "Pen", price: -1 })).status).toBe(400);
    expect(send).not.toHaveBeenCalled();
    send.mockResolvedValueOnce({} as never);
    const response = await request(app).post("/api/v1/products").set(token).send({ name: "Pen", description: "Blue", price: 250, userId: "other" });
    expect(response.status).toBe(201);
    expect(response.body.userId).toBe(owner);
    expect(send.mock.calls[0][0]).toBeInstanceOf(PutCommand);
    expect(send.mock.calls[0][0].input).toMatchObject({ Item: { userId: owner, price: 250 } });
  });

  it("uses owner-scoped keys for reading, updating and deleting", async () => {
    send.mockResolvedValueOnce({ Item: item } as never);
    expect((await request(app).get("/api/v1/products/product-1").set(token)).status).toBe(200);
    send.mockResolvedValueOnce({ Attributes: { ...item, price: 300 } } as never);
    expect((await request(app).patch("/api/v1/products/product-1").set(token).send({ price: 300 })).status).toBe(200);
    send.mockResolvedValueOnce({} as never);
    expect((await request(app).delete("/api/v1/products/product-1").set(token)).status).toBe(204);
    expect(send.mock.calls[0][0]).toBeInstanceOf(GetCommand);
    expect(send.mock.calls[1][0]).toBeInstanceOf(UpdateCommand);
    expect(send.mock.calls[2][0]).toBeInstanceOf(DeleteCommand);
    for (const [command] of send.mock.calls) {
      expect(command.input).toMatchObject({ Key: { userId: owner, productId: "product-1" } });
    }
  });

  it("returns 404 for missing or other-owner records and failed conditional writes", async () => {
    send.mockResolvedValueOnce({} as never);
    expect((await request(app).get("/api/v1/products/unknown").set(token)).status).toBe(404);
    const missing = Object.assign(new Error("Missing product"), { name: "ConditionalCheckFailedException" });
    send.mockRejectedValueOnce(missing);
    expect((await request(app).patch("/api/v1/products/unknown").set(token).send({ price: 300 })).status).toBe(404);
    send.mockRejectedValueOnce(missing);
    expect((await request(app).delete("/api/v1/products/unknown").set(token)).status).toBe(404);
  });
  it("creates a blog with verified authorship and validates its own fields", async () => {
    expect((await request(app).post("/api/v1/blogs").set(token).send({ name: "wrong model" })).status).toBe(400);
    expect(send).not.toHaveBeenCalled();
    send.mockResolvedValueOnce({} as never);
    const response = await request(app).post("/api/v1/blogs").set(token).send({ title: "First", content: "Article", authorId: "other" });
    expect(response.status).toBe(201);
    expect(response.body).toMatchObject({ authorId: owner, title: "First", content: "Article" });
    expect(send.mock.calls[0][0].input).toMatchObject({ TableName: "test-blogs", Item: { userId: owner, title: "First" } });
  });

  it("filters only the author's blog records and uses owner-scoped deletion", async () => {
    send.mockResolvedValueOnce({ Items: [{ userId: owner, blogId: "blog-1", title: "First", content: "Article", category: "Tech", createdAt: "2026-01-01" }] } as never);
    const response = await request(app).get("/api/v1/blogs?category=Tech&q=article").set(token);
    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({ total: 1, data: [{ id: "blog-1", authorId: owner }] });
    expect(send.mock.calls[0][0].input).toMatchObject({ ExpressionAttributeValues: { ":uid": owner } });
    send.mockResolvedValueOnce({} as never);
    expect((await request(app).delete("/api/v1/blogs/blog-1").set(token)).status).toBe(204);
    expect(send.mock.calls[1][0].input).toMatchObject({ TableName: "test-blogs", Key: { userId: owner, blogId: "blog-1" } });
  });

  it("derives order totals from the owner's stored product and repeats requests safely", async () => {
    const orderToken = { ...token, "Idempotency-Key": "order-1" };
    const body = { productId: "product-1", quantity: 2, totalPrice: 1, userId: "other" };
    send.mockResolvedValueOnce({} as never);
    send.mockResolvedValueOnce({ Item: item } as never);
    send.mockResolvedValueOnce({} as never);
    const response = await request(app).post("/api/v1/orders").set(orderToken).send(body);
    expect(response.status).toBe(201);
    expect(response.body).toMatchObject({ userId: owner, unitPrice: 250, totalPrice: 500, status: "pending" });
    expect(send.mock.calls[2][0].input).toMatchObject({ TableName: "test-orders", Item: { orderId: "order-1", userId: owner, quantity: 2, totalPrice: 500 } });
    const stored = { ...response.body, orderId: "order-1" };
    send.mockResolvedValueOnce({ Item: stored } as never);
    expect((await request(app).post("/api/v1/orders").set(orderToken).send(body)).status).toBe(200);
    send.mockResolvedValueOnce({ Item: stored } as never);
    expect((await request(app).post("/api/v1/orders").set(orderToken).send({ ...body, quantity: 3 })).status).toBe(409);
    expect(send.mock.calls.filter(([command]) => command instanceof PutCommand)).toHaveLength(1);
  });
});
