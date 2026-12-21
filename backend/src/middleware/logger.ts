import { Request, Response, NextFunction } from "express";

/** Record request timing and response status through the response lifecycle, then call next to continue routing. */
export function logger(req: Request, res: Response, next: NextFunction) {
  const start = Date.now();

  // Response complete hone par status code + time log hota hai.
  res.on("finish", () => {
    console.log(
      `${req.method} ${req.originalUrl} -> ${res.statusCode} (${Date.now() - start}ms)`
    );
  });

  next();
}
