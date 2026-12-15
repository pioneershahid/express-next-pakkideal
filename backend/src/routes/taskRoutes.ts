import { Router, Response } from "express";
import {
  listTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
} from "../data/tasks";
import { Task } from "../models/task";
import { AuthenticatedRequest } from "../middleware/auth";
import { asyncHandler } from "../middleware/asyncHandler";
import { validateTask } from "../middleware/validate";

const router = Router();

// GET /tasks?completed=true&q=deploy&page=1&limit=20
router.get(
  "/",
  asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
    const userId = req.user!.id;
    const { completed, q } = req.query;
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20));

    let result: Task[] = await listTasks(userId);

    if (completed === "true" || completed === "false") {
      result = result.filter((t) => t.completed === (completed === "true"));
    }

    if (typeof q === "string" && q.trim() !== "") {
      const needle = q.trim().toLowerCase();
      result = result.filter((t) => t.name.toLowerCase().includes(needle));
    }

    const start = (page - 1) * limit;
    res.json({
      data: result.slice(start, start + limit),
      total: result.length,
      page,
      limit,
    });
  })
);

// GET /tasks/:id
router.get(
  "/:id",
  asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
    const task = await getTask(req.user!.id, req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
  })
);

// POST /tasks
router.post(
  "/",
  validateTask("create"),
  asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
    const task = await createTask(
      req.user!.id,
      String(req.body.name).trim(),
      req.body.completed ?? false
    );
    res.status(201).json(task);
  })
);

// PUT /tasks/:id
router.put(
  "/:id",
  validateTask("replace"),
  asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
    const task = await updateTask(req.user!.id, req.params.id, {
      name: String(req.body.name).trim(),
      completed: req.body.completed,
    });
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
  })
);

// PATCH /tasks/:id
router.patch(
  "/:id",
  validateTask("update"),
  asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
    const task = await updateTask(req.user!.id, req.params.id, {
      name: req.body.name !== undefined ? String(req.body.name).trim() : undefined,
      completed: req.body.completed,
    });
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
  })
);

// DELETE /tasks/:id
router.delete(
  "/:id",
  asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
    const deleted = await deleteTask(req.user!.id, req.params.id);
    if (!deleted) return res.status(404).json({ message: "Task not found" });
    res.status(204).send();
  })
);

export default router;
