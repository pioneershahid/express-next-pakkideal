import { Request, Response, NextFunction } from "express";

/** Return a JSON 404 for requests that reach the end of the registered Express routes. */
export function notFound(req: Request, res: Response) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}

// 4 arguments zaroori hain, warna Express ise error middleware nahi samajhta.
/** Handle errors passed by Express middleware and return the configured JSON error response. */
export function errorHandler(
  err: Error & { status?: number; type?: string },
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  // Malformed JSON body
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON body" });
  }

  console.error(err);
  res.status(err.status ?? 500).json({ message: "Internal Server Error" });
}
