import { Router, Response } from "express";
import type { Server as HttpServer } from "http";
import { Server } from "socket.io";
import { AuthenticatedRequest, verifyCognitoToken } from "../middleware/auth";
import { asyncHandler } from "../middleware/asyncHandler";
import { listConversations, listMessages, saveMessage } from "../data/chat";
import { blocked, chatPeers } from "../data/marketplace";
import type { ChatMessage } from "../models/chat";

const router = Router();
const socketPath = "/api/v1/chat/socket.io";
type SendResult = { message: ChatMessage } | { error: string };

/** Check that a peer ID is a valid bounded string and differs from the verified caller ID. */
function validPeer(peerId: unknown, userId: string): peerId is string {
  return typeof peerId === "string" && /^[a-zA-Z0-9_-]{1,128}$/.test(peerId) && peerId !== userId;
}

/** Return the authenticated user?s conversation summaries. */
router.get("/conversations", asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user!.id;
  const [conversations, peers] = await Promise.all([listConversations(userId), chatPeers(userId)]);
  const eligiblePeers = (await Promise.all(peers.map(async peer => ({ peer, blocked: await blocked(userId, peer) })))).filter(entry => !entry.blocked).map(entry => entry.peer);
  res.json({ data: conversations, eligiblePeers });
}));

/** Validate the peer and pagination cursor, clamp the requested limit, and read the caller?s message history. */
router.get("/conversations/:peerId/messages", asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user!.id;
  const peerId = req.params.peerId;
  const before = req.query.before;
  if (!validPeer(peerId, userId) || (before !== undefined && (typeof before !== "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z#[a-f0-9-]{36}$/.test(before)))) {
    return res.status(400).json({ message: "Invalid conversation or cursor" });
  }
  const requestedLimit = Number(req.query.limit);
  const limit = Number.isSafeInteger(requestedLimit) && requestedLimit > 0 ? Math.min(requestedLimit, 100) : 50;
  res.json(await listMessages(userId, peerId, limit, before));
}));

/** Extract the session token from the handshake cookie header for subsequent signature verification. */
function cookieToken(cookie: string | undefined): string | undefined {
  const value = cookie?.split(";").map((part) => part.trim()).find((part) => part.startsWith("tasks_id_token="));
  return value ? decodeURIComponent(value.slice("tasks_id_token=".length)) : undefined;
}

/** Mount Socket.IO on the existing HTTP server, enforce allowed origins and verify the handshake token. Join the verified user's room, persist private messages before delivery, and enforce token expiry. */
export function attachChat(server: HttpServer, origins: string[]) {
  const io = new Server(server, {
    path: socketPath,
    transports: ["websocket"],
    maxHttpBufferSize: 16 * 1024,
    cors: { origin: origins, credentials: true },
    allowRequest: (req, callback) => callback(null, !req.headers.origin || origins.includes(req.headers.origin)),
  });

  io.use(async (socket, next) => {
    try {
      const explicitToken = socket.handshake.auth.token;
      const token = typeof explicitToken === "string" ? explicitToken : cookieToken(socket.handshake.headers.cookie);
      if (!token) return next(new Error("Authentication required"));
      const user = await verifyCognitoToken(token);
      socket.data.user = user;
      next();
    } catch {
      next(new Error("Invalid or expired token"));
    }
  });

  io.on("connection", (socket) => {
    const { id: userId, expiresAt } = socket.data.user as Awaited<ReturnType<typeof verifyCognitoToken>>;
    socket.join(`user:${userId}`);
    const expiry = setTimeout(() => socket.disconnect(true), Math.max(0, Math.min(expiresAt - Date.now(), 2147483647)));
    socket.on("disconnect", () => clearTimeout(expiry));

    let sent = 0; let windowStart = Date.now();
    socket.on("private_chat", async (payload: unknown, acknowledge?: (result: SendResult) => void) => {
      const reply = typeof acknowledge === "function" ? acknowledge : () => {};
      if (Date.now() - windowStart >= 60000) { windowStart = Date.now(); sent = 0; }
      if (++sent > 30) return reply({ error: "Message rate limit reached" });
      if (Date.now() >= expiresAt) { reply({ error: "Token expired" }); socket.disconnect(true); return; }
      if (!payload || typeof payload !== "object") return reply({ error: "Invalid message" });
      const { to_user, message } = payload as { to_user?: unknown; message?: unknown };
      if (!validPeer(to_user, userId) || typeof message !== "string" || !message.trim() || message.length > 2000) {
        return reply({ error: "Invalid recipient or message" });
      }
      try {
        if (await blocked(userId, to_user)) return reply({ error: "Interaction unavailable" });
        if (!(await chatPeers(userId)).includes(to_user)) return reply({ error: "An accepted offer is required to message this account" });
        const saved = await saveMessage(userId, to_user, message.trim());
        io.to([`user:${userId}`, `user:${to_user}`]).emit("private_chat", saved);
        reply({ message: saved });
      } catch (error) {
        console.error("Chat persistence failed:", error);
        reply({ error: "Message could not be saved" });
      }
    });
  });
  return io;
}

export default router;
