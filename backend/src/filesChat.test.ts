import { createServer } from "http";
import type { AddressInfo } from "net";
import request from "supertest";
import { io as connect, Socket } from "socket.io-client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { jwtVerify } from "jose";
import { TransactWriteCommand } from "@aws-sdk/lib-dynamodb";
import { docClient, QueryCommand } from "./database/dynamoClient";
import { attachChat } from "./routes/chatRoute";
import app from "./app";

vi.hoisted(() => {
  process.env.COGNITO_USER_POOL_ID = "test-pool";
  process.env.COGNITO_CLIENT_ID = "test-client";
  process.env.AWS_ACCESS_KEY_ID = "test";
  process.env.AWS_SECRET_ACCESS_KEY = "test";
  process.env.S3_ENDPOINT = "http://127.0.0.1:4566";
  process.env.UPLOADS_BUCKET = "test-uploads";
  process.env.CHAT_TABLE = "test-chat";
});
vi.mock("jose", () => ({ createRemoteJWKSet: vi.fn(), jwtVerify: vi.fn() }));
const send = vi.spyOn(docClient, "send");
const authHeader = { Authorization: "Bearer user-a" };

beforeEach(() => {
  send.mockReset();
  vi.mocked(jwtVerify).mockReset();
  vi.mocked(jwtVerify).mockImplementation(async (token) => ({
    payload: { sub: String(token), token_use: "id", exp: Math.floor(Date.now() / 1000) + 3600 },
    protectedHeader: { alg: "RS256" },
  }) as Awaited<ReturnType<typeof jwtVerify>>);
});

describe("File signing without S3 integration", () => {
  it("requires authentication, validates metadata and signs an owner-scoped PUT locally", async () => {
    expect((await request(app).post("/api/v1/files/signed-url").send({ contentType: "image/png", size: 12 })).status).toBe(401);
    expect((await request(app).post("/api/v1/files/signed-url").set(authHeader).send({ contentType: "text/html", size: 12 })).status).toBe(400);
    expect((await request(app).post("/api/v1/files/signed-url").set(authHeader).send({ contentType: "image/png", size: 11000000 })).status).toBe(400);
    const response = await request(app).post("/api/v1/files/signed-url").set(authHeader).send({ contentType: "image/png", size: 12, userId: "user-b" });
    expect(response.status).toBe(200);
    expect(response.body.key).toMatch(/^uploads\/user-a\/[a-f0-9-]+\.png$/);
    const url = new URL(response.body.uploadUrl);
    expect(url.searchParams.get("X-Amz-Expires")).toBe("300");
    expect(url.searchParams.get("X-Amz-SignedHeaders")).toContain("content-type");
    expect(url.searchParams.get("X-Amz-SignedHeaders")).toContain("content-length");
    expect(url.searchParams.has("X-Amz-Signature")).toBe(true);
    const own = await request(app).get("/api/v1/files/download-url").query({ key: response.body.key }).set(authHeader);
    expect(own.status).toBe(200);
    expect((await request(app).get("/api/v1/files/download-url").query({ key: response.body.key }).set("Authorization", "Bearer user-b")).status).toBe(404);
  });
});

describe("Chat without live Cognito or DynamoDB", () => {
  const clients: Socket[] = [];
  let closeServer: (() => Promise<void>) | undefined;
  afterEach(async () => {
    clients.splice(0).forEach((client) => client.disconnect());
    await closeServer?.();
    closeServer = undefined;
  });

  async function start() {
    const server = createServer(app);
    const io = attachChat(server, ["http://localhost:4306"]);
    closeServer = () => new Promise<void>((resolve) => io.close(() => resolve()));
    await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
    return `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  }

  function open(url: string, token?: string, cookie?: string) {
    const client = connect(url, { path: "/api/v1/chat/socket.io", transports: ["websocket"], auth: { token }, extraHeaders: cookie ? { Cookie: cookie } : undefined, reconnection: false });
    clients.push(client);
    return client;
  }

  it("rejects unauthenticated sockets and sends persisted messages to the verified participants", async () => {
    const url = await start();
    const anonymous = open(url);
    await new Promise<void>((resolve) => anonymous.once("connect_error", () => resolve()));
    const sender = open(url, "user-a");
    const receiver = open(url, undefined, "tasks_id_token=user-b");
    await Promise.all([sender, receiver].map((socket) => new Promise<void>((resolve, reject) => {
      socket.once("connect", resolve);
      socket.once("connect_error", reject);
    })));
    send.mockResolvedValueOnce({} as never).mockResolvedValueOnce({} as never).mockResolvedValueOnce({ Items: [{ offer: { buyerId: "user-a", sellerId: "user-b", status: "accepted" } }] } as never).mockResolvedValueOnce({} as never);
    const delivered = new Promise((resolve) => receiver.once("private_chat", resolve));
    const result = await sender.timeout(1000).emitWithAck("private_chat", { to_user: "user-b", message: "Hello", from_user: "spoof" });
    expect(result.message).toMatchObject({ senderId: "user-a", receiverId: "user-b", message: "Hello" });
    expect(await delivered).toEqual(result.message);
    const command = send.mock.calls[3][0];
    expect(command).toBeInstanceOf(TransactWriteCommand);
    expect(command.input).toMatchObject({ TransactItems: [
      { Put: { TableName: "test-chat", Item: { userId: "user-a", senderId: "user-a", receiverId: "user-b" } } },
      { Put: { TableName: "test-chat", Item: { userId: "user-b", senderId: "user-a", receiverId: "user-b" } } },
    ] });
    expect(await sender.timeout(1000).emitWithAck("private_chat", { to_user: "user-b", message: "" })).toMatchObject({ error: "Invalid recipient or message" });
    expect(send).toHaveBeenCalledTimes(4);

    for (const status of ["pending", "rejected", "cancelled"]) {
      send.mockResolvedValueOnce({} as never).mockResolvedValueOnce({} as never)
        .mockResolvedValueOnce({ Items: [{ offer: { buyerId: "user-a", sellerId: "user-b", status } }] } as never);
      expect(await sender.timeout(1000).emitWithAck("private_chat", { to_user: "user-b", message: "Hello" }))
        .toEqual({ error: "An accepted offer is required to message this account" });
      expect(send.mock.calls.at(-1)?.[0]).toBeInstanceOf(QueryCommand);
    }

    send.mockResolvedValueOnce({} as never).mockResolvedValueOnce({} as never)
      .mockResolvedValueOnce({ Items: [{ offer: { buyerId: "user-a", sellerId: "user-b", status: "completed" } }] } as never)
      .mockResolvedValueOnce({} as never);
    expect(await sender.timeout(1000).emitWithAck("private_chat", { to_user: "user-b", message: "Thanks!" }))
      .toMatchObject({ message: { senderId: "user-a", receiverId: "user-b", message: "Thanks!" } });
  });

  it("reads message history only from the verified user's partition", async () => {
    const message = { id: "msg", senderId: "user-b", receiverId: "user-a", message: "Hello", timestamp: "2026-01-01T00:00:00.000Z" };
    send.mockResolvedValueOnce({ Items: [message] } as never);
    const response = await request(app).get("/api/v1/chat/conversations/user-b/messages?userId=other").set(authHeader);
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ data: [message], nextCursor: null });
    expect(send.mock.calls[0][0]).toBeInstanceOf(QueryCommand);
    expect(send.mock.calls[0][0].input).toMatchObject({ ExpressionAttributeValues: { ":uid": "user-a", ":prefix": "peer#user-b#" } });
  });
});
