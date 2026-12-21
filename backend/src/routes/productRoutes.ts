import { Router, Response } from "express";
import { listProducts, getProduct, createProduct, updateProduct, deleteProduct } from "../data/products";
import { AuthenticatedRequest } from "../middleware/auth";
import { asyncHandler } from "../middleware/asyncHandler";
import { validateProduct } from "../middleware/validate";

const router = Router();

/** Select editable marketplace metadata and ensure image keys belong to the verified seller. */
function listingFields(req: AuthenticatedRequest) {
  const { category, location, condition, status, imageKeys } = req.body;
  if (imageKeys?.some((key: string) => !key.startsWith(`uploads/${encodeURIComponent(req.user!.id)}/`))) return null;
  return { category, location: location?.trim(), condition, status, imageKeys, currency: "EUR" as const };
}

/** Read the owner?s products, clamp pagination inputs, and return a page with total count. */
router.get("/", asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const result = await listProducts(req.user!.id);
  const requestedPage = Number(req.query.page);
  const page = Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const limit = Math.min(100, Math.max(1, Math.floor(Number(req.query.limit) || 20)));
  const start = (page - 1) * limit;
  res.json({ data: result.slice(start, start + limit), total: result.length, page, limit });
}));

/** Find the product using the verified owner and path ID, or return 404. */
router.get("/:id", asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const product = await getProduct(req.user!.id, req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
}));

/** Validate the product payload, trim text, store the price as supplied minor units and return 201. */
router.post("/", validateProduct("create"), asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const fields = listingFields(req);
  if (!fields) return res.status(400).json({ message: "Invalid image ownership" });
  const product = await createProduct(req.user!.id, {
    ...fields,
    name: req.body.name.trim(),
    description: req.body.description.trim(),
    price: req.body.price,
  });
  res.status(201).json(product);
}));

/** Validate optional fields, update the owner?s record and return the persisted product or 404. */
router.patch("/:id", validateProduct("update"), asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const fields = listingFields(req);
  if (!fields) return res.status(400).json({ message: "Invalid image ownership" });
  const product = await updateProduct(req.user!.id, req.params.id, {
    ...fields,
    name: req.body.name?.trim(),
    description: req.body.description?.trim(),
    price: req.body.price,
  });
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
}));

/** Delete the owner?s product and return an empty 204 or a 404. */
router.delete("/:id", asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  if (!await deleteProduct(req.user!.id, req.params.id)) {
    return res.status(404).json({ message: "Product not found" });
  }
  res.status(204).send();
}));

export default router;
