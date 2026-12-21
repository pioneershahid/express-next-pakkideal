import express from "express";
import cors from "cors";
import http from "http";
import taskRoutes from "./routes/taskRoutes";
import marketplaceRoutes from "./routes/marketplaceRoutes";
import catalogueRoutes from "./routes/catalogueRoutes";
import productRoutes from "./routes/productRoutes";
import userRoutes from "./routes/usersRoute";
import blogRoutes from "./routes/blogsRoute";
import orderRoutes from "./routes/orderRoutes";
import fileRoutes from "./routes/fileRoute";
import chatRoutes, { attachChat } from "./routes/chatRoute";
import { logger } from "./middleware/logger";
import { marketplaceRateLimit } from "./middleware/rateLimit";
import { auth } from "./middleware/auth";
import { notFound, errorHandler } from "./middleware/errorHandler";

const app = express();
const server = http.createServer(app);

const origins = (process.env.CORS_ORIGIN ?? "http://localhost:4306")
  .split(",")
  .map((origin) => origin.trim());

app.use(cors({ origin: origins }));
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(logger);

app.get("/health", (_req, res) => {
  res.json({ status: "Healthy" });
});

// Keep the original task URL available during the versioned API migration.
app.use(["/tasks", "/api/v1/tasks"], auth, taskRoutes);
app.use("/api/v1/catalogue", catalogueRoutes);
app.use("/api/v1/marketplace", auth, marketplaceRateLimit(120, 60000), marketplaceRoutes);
app.use("/api/v1/products", auth, productRoutes);
app.use("/api/v1/users", auth, userRoutes);
app.use("/api/v1/blogs", auth, blogRoutes);
app.use("/api/v1/orders", auth, orderRoutes);
app.use("/api/v1/files", auth, fileRoutes);
app.use("/api/v1/chat", auth, chatRoutes);

app.get("/api/v1/tests", (_req, res) => {
  res.json({ message: "Test route is working!" });
});

app.use(notFound);
app.use(errorHandler);

if (require.main === module) {
  const port = Number(process.env.PORT ?? 3000);
  const io = attachChat(server, origins);
  // Stop accepting traffic and disconnect sockets on ECS termination.
  function shutdown() {
    const timeout = setTimeout(() => process.exit(1), 25000);
    timeout.unref();
    io.close(() => { clearTimeout(timeout); process.exit(0); });
  }
  process.once("SIGTERM", shutdown);
  process.once("SIGINT", shutdown);
  server.listen(port, "0.0.0.0", () => {
    console.log(`Server running on port ${port}`);
  });
}

export default app;
