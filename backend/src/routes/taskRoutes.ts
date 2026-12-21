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
/** Read the authenticated owner?s task list, apply completion and name filters, then slice the requested page. */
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
/** Read a task by owner and route ID, returning 404 when absent. */
router.get(
  "/:id",
  asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
    const task = await getTask(req.user!.id, req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
  })
);

// POST /tasks
/** Run create validation first, persist the trimmed name and completion flag, and return 201. */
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
/** Validate the replacement fields and update both editable properties for the owned task. */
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
/** Validate supplied fields and preserve omitted properties in the partial update. */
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
/** Delete the owned task and return 204 on success or 404 when absent. */
router.delete(
  "/:id",
  asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
    const deleted = await deleteTask(req.user!.id, req.params.id);
    if (!deleted) return res.status(404).json({ message: "Task not found" });
    res.status(204).send();
  })
);

export default router;
