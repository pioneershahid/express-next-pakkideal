import { Request, Response, NextFunction, RequestHandler } from "express";

// Express 4 async errors khud catch nahi karta; ye wrapper unhein error middleware tak pohonchata hai.
export function asyncHandler(
  fn: (req: Request, res: Response, next: NextFunction) => Promise<unknown>
): RequestHandler {
  return (req, res, next) => {
    fn(req, res, next).catch(next);
  };
}
