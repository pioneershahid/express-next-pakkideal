import { Request, Response, NextFunction, RequestHandler } from "express";

// Express 4 async errors khud catch nahi karta; ye wrapper unhein error middleware tak pohonchata hai.
/** Wrap an asynchronous Express route so rejected promises are passed to next and handled by the shared error middleware. */
export function asyncHandler(
  fn: (req: Request, res: Response, next: NextFunction) => Promise<unknown>
): RequestHandler {
  return (req, res, next) => {
    fn(req, res, next).catch(next);
  };
}
