import { Router, Response } from "express";
import { AuthenticatedRequest } from "../middleware/auth";
import { asyncHandler } from "../middleware/asyncHandler";
import { listOrders, getOrder, createOrder, cancelOrder } from "../data/orders";
import { getProduct } from "../data/products";

const router = Router();

router.get("/", asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const result = await listOrders(req.user!.id);
  const requestedPage = Number(req.query.page);
  const page = Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const limit = Math.min(100, Math.max(1, Math.floor(Number(req.query.limit) || 20)));
  const start = (page - 1) * limit;
  res.json({ data: result.slice(start, start + limit), total: result.length, page, limit });
}));

router.get("/:id", asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const order = await getOrder(req.user!.id, req.params.id);
  if (!order) return res.status(404).json({ message: "Order not found" });
  res.json(order);
}));

router.post("/", asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user!.id;
  const { productId, quantity } = req.body ?? {};
  const orderId = req.get("Idempotency-Key")?.trim();
  if (!orderId || !/^[a-zA-Z0-9_-]{1,128}$/.test(orderId) || typeof productId !== "string" || !productId.trim() || productId.length > 128 || !Number.isSafeInteger(quantity) || quantity <= 0) {
    return res.status(400).json({ message: "Provide a valid Idempotency-Key, productId and positive integer quantity" });
  }
  const existing = await getOrder(userId, orderId);
  if (existing) {
    if (existing.productId !== productId || existing.quantity !== quantity) return res.status(409).json({ message: "Idempotency-Key already used for a different order" });
    return res.json(existing);
  }
  const product = await getProduct(userId, productId);
  if (!product) return res.status(404).json({ message: "Product not found" });
  const totalPrice = product.price * quantity;
  if (!Number.isSafeInteger(totalPrice) || totalPrice < 0) return res.status(400).json({ message: "Invalid order total" });
  const { order, created } = await createOrder(userId, orderId, { productId, quantity, unitPrice: product.price, totalPrice });
  if (order.productId !== productId || order.quantity !== quantity) return res.status(409).json({ message: "Idempotency-Key already used for a different order" });
  res.status(created ? 201 : 200).json(order);
}));

router.post("/:id/cancel", asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const order = await cancelOrder(req.user!.id, req.params.id);
  if (!order) return res.status(404).json({ message: "Pending order not found" });
  res.json(order);
}));

export default router;
