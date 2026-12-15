import express from "express";
import cors from "cors";
import taskRoutes from "./routes/taskRoutes";
import { logger } from "./middleware/logger";
import { auth } from "./middleware/auth";
import { notFound, errorHandler } from "./middleware/errorHandler";

const app = express();

// Sirf tab zaroori jab browser seedha backend ko call kare.
// Next.js proxy (/api/*) use karein to CORS ki zaroorat nahi.
const origins = (process.env.CORS_ORIGIN ?? "http://localhost:3000")
  .split(",")
  .map((o) => o.trim());
app.use(cors({ origin: origins }));

app.use(express.json());
app.use(logger);

// Public route: ALB / ECS health check ke liye (auth ke bina)
app.get("/health", (_req, res) => {
  res.json({ status: "Healthy" });
});

// Protected routes
app.use("/tasks", auth, taskRoutes);

app.use(notFound);
app.use(errorHandler);

if (require.main === module) {
  const port = Number(process.env.PORT ?? 3000);

  // 0.0.0.0 zaroori hai, warna container ke bahar se reachable nahi hoga
  app.listen(port, "0.0.0.0", () => {
    console.log(`Server running on port ${port}`);
  });
}

export default app;
