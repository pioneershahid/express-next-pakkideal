import { Router } from "express";
import { AuthenticatedRequest } from "../middleware/auth";
import { asyncHandler } from "../middleware/asyncHandler";
import { getProduct } from "../data/products";
import { makeOffer, getOffer, changeOffer, listRecords, putRecord, deleteRecord } from "../data/marketplace";
const router = Router();
const validId = (id: unknown): id is string => typeof id === "string" && /^[a-zA-Z0-9_-]{1,128}$/.test(id);
const validAmount = (value: unknown): value is number => typeof value === "number" && Number.isSafeInteger(value) && value > 0;

/** Create a buyer proposal on a currently available listing. */
router.post("/offers", asyncHandler(async (req: AuthenticatedRequest, res) => {
  const { sellerId, productId, amount } = req.body ?? {};
  const buyerId = req.user!.id;
  if (!validId(sellerId) || !validId(productId) || !validAmount(amount) || sellerId === buyerId) return res.status(400).json({ message: "Invalid offer" });
  const listing = await getProduct(sellerId, productId);
  if (!listing || listing.status !== "available") return res.status(404).json({ message: "Listing unavailable" });
  try { res.status(201).json(await makeOffer(buyerId, listing, amount)); }
  catch (error) { if (error instanceof Error && error.name === "TransactionCanceledException") return res.status(409).json({ message: "Listing changed; refresh and try again" }); throw error; }
}));

/** Return offer copies belonging to the caller. */
router.get("/offers", asyncHandler(async (req: AuthenticatedRequest, res) => {
  res.json({ data: (await listRecords(req.user!.id, "offer#")).map(record => record.offer) });
}));

/** Validate an action against the current proposal's version and participant identity. */
router.post("/offers/:id", asyncHandler(async (req: AuthenticatedRequest, res) => {
  const { action, amount, version } = req.body ?? {};
  const userId = req.user!.id;
  const offer = await getOffer(userId, req.params.id);
  if (!offer) return res.status(404).json({ message: "Offer not found" });
  if (version !== offer.version) return res.status(409).json({ message: "Offer changed; refresh and try again" });
  if (action === "counter" && !validAmount(amount)) return res.status(400).json({ message: "Invalid counter amount" });
  try { const result = await changeOffer(userId, offer, action, amount); if (!result) return res.status(409).json({ message: "Action not permitted" }); res.json(result); }
  catch (error) { if (error instanceof Error && error.name === "TransactionCanceledException") return res.status(409).json({ message: "Offer or listing changed; refresh and try again" }); throw error; }
}));

/** Save a public listing reference under the caller's wishlist partition. */
router.post("/favourites", asyncHandler(async (req: AuthenticatedRequest, res) => {
  const { sellerId, productId } = req.body ?? {};
  if (!validId(sellerId) || !validId(productId)) return res.status(400).json({ message: "Invalid listing" });
  const listing = await getProduct(sellerId, productId);
  if (!listing || listing.status !== "available") return res.status(404).json({ message: "Listing unavailable" });
  await putRecord(req.user!.id, "favourite#" + sellerId + "#" + productId, { sellerId, productId, name: listing.name });
  res.status(201).json({ saved: true });
}));
router.get("/favourites", asyncHandler(async (req: AuthenticatedRequest, res) => {
  res.json({ data: (await listRecords(req.user!.id, "favourite#")).map(({ sellerId, productId, name }) => ({ sellerId, productId, name })) });
}));
router.delete("/favourites/:sellerId/:productId", asyncHandler(async (req: AuthenticatedRequest, res) => {
  if (!validId(req.params.sellerId) || !validId(req.params.productId)) return res.status(400).json({ message: "Invalid listing" });
  await deleteRecord(req.user!.id, "favourite#" + req.params.sellerId + "#" + req.params.productId);
  res.status(204).send();
}));
export default router;
