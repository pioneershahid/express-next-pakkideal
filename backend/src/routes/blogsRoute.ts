import { Router, Response } from "express";
import { listBlogs, getBlog, createBlog, updateBlog, deleteBlog } from "../data/blogs";
import { AuthenticatedRequest } from "../middleware/auth";
import { asyncHandler } from "../middleware/asyncHandler";
import { validateBlog } from "../middleware/validate";

const router = Router();

/** Read the owner?s blogs, apply category and text filters, sort by creation date, and slice the requested page. */
router.get("/", asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  let blogs = await listBlogs(req.user!.id);
  const { q, category, sortDate } = req.query;
  if (typeof category === "string") blogs = blogs.filter((blog) => blog.category === category);
  if (typeof q === "string" && q.trim()) {
    const term = q.trim().toLowerCase();
    blogs = blogs.filter((blog) => [blog.title, blog.content, blog.summary, blog.category].some((value) => value?.toLowerCase().includes(term)));
  }
  blogs.sort((a, b) => sortDate === "asc" ? a.createdAt.localeCompare(b.createdAt) : b.createdAt.localeCompare(a.createdAt));
  const requestedPage = Number(req.query.page);
  const page = Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const limit = Math.min(100, Math.max(1, Math.floor(Number(req.query.limit) || 20)));
  const start = (page - 1) * limit;
  res.json({ data: blogs.slice(start, start + limit), total: blogs.length, page, limit });
}));

/** Read the owned blog by ID and return 404 when absent. */
router.get("/:id", asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const blog = await getBlog(req.user!.id, req.params.id);
  if (!blog) return res.status(404).json({ message: "Blog not found" });
  res.json(blog);
}));

/** Validate title and content, trim supplied fields and persist a new blog. */
router.post("/", validateBlog("create"), asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const blog = await createBlog(req.user!.id, {
    title: req.body.title.trim(),
    content: req.body.content.trim(),
    category: req.body.category?.trim(),
    summary: req.body.summary?.trim(),
  });
  res.status(201).json(blog);
}));

/** Apply validated supplied fields to the owned blog and return the updated record. */
router.patch("/:id", validateBlog("update"), asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const blog = await updateBlog(req.user!.id, req.params.id, {
    title: req.body.title?.trim(),
    content: req.body.content?.trim(),
    category: req.body.category?.trim(),
    summary: req.body.summary?.trim(),
  });
  if (!blog) return res.status(404).json({ message: "Blog not found" });
  res.json(blog);
}));

/** Delete the owned blog and return 204 or 404. */
router.delete("/:id", asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  if (!await deleteBlog(req.user!.id, req.params.id)) return res.status(404).json({ message: "Blog not found" });
  res.status(204).send();
}));

export default router;
