import { Router, Response } from "express";
import { AuthenticatedRequest } from "../middleware/auth";
import { User } from "../models/users";

const router = Router();

/** Return the identity attached by authentication middleware so Next.js can verify the current user. */
router.get("/me", (req: AuthenticatedRequest, res: Response) => {
  const user: User = { id: req.user!.id, email: req.user!.email };
  res.json(user);
});

export default router;
