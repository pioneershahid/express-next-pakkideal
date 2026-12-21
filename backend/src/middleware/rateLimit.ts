import type { RequestHandler } from "express";
import type { AuthenticatedRequest } from "./auth";

/** Bound the number of marketplace requests per verified account in a moving fixed-length window. The map is process-local; distributed enforcement is a separate deployment step. */
export function marketplaceRateLimit(maxRequests: number, windowMs: number): RequestHandler {
  const buckets = new Map<string, { count: number; expiresAt: number }>();
  return (req: AuthenticatedRequest, res, next) => {
    const userId = req.user?.id;
    if (!userId) return next();
    const now = Date.now();
    if (buckets.size >= 10000) { for (const [key, bucket] of buckets) if (bucket.expiresAt <= now) buckets.delete(key); }
    let bucket = buckets.get(userId);
    if (!bucket || bucket.expiresAt <= now) {
      if (!bucket && buckets.size >= 10000) return res.status(503).json({ message: "Request limit capacity reached" });
      bucket = { count: 0, expiresAt: now + windowMs }; buckets.set(userId, bucket);
    }
    bucket.count++;
    if (bucket.count > maxRequests) { res.set("Retry-After", String(Math.ceil((bucket.expiresAt - now) / 1000))); return res.status(429).json({ message: "Too many requests; try again shortly" }); }
    next();
  };
}
