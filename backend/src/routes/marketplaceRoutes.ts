import { randomUUID } from "crypto";
import { Router } from "express";
import { AuthenticatedRequest } from "../middleware/auth";
import { asyncHandler } from "../middleware/asyncHandler";
import { getProduct, listProducts } from "../data/products";
import { makeOffer, getOffer, changeOffer, listRecords, putRecord, deleteRecord, getRecord, writeReview, blocked, shipOffer } from "../data/marketplace";
const router = Router();
const validId = (id: unknown): id is string => typeof id === "string" && /^[a-zA-Z0-9_-]{1,128}$/.test(id);
const validAmount = (value: unknown): value is number => typeof value === "number" && Number.isSafeInteger(value) && value > 0;

/** Create a buyer proposal on a currently available listing. */
router.post("/offers", asyncHandler(async (req: AuthenticatedRequest, res) => {
  const { sellerId, productId, amount } = req.body ?? {};
  const buyerId = req.user!.id;
  if (!validId(sellerId) || !validId(productId) || !validAmount(amount) || sellerId === buyerId) return res.status(400).json({ message: "Invalid offer" });
  if (await blocked(buyerId, sellerId)) return res.status(403).json({ message: "Interaction unavailable" });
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
/** Store public display information separately from private contact details. */
router.get("/profile", asyncHandler(async (req: AuthenticatedRequest, res) => {
  const record = await getRecord(req.user!.id, "profile");
  res.json({ displayName: record?.displayName ?? "", location: record?.location ?? "", contact: record?.contact ?? "", photoKey: record?.photoKey ?? "" });
}));
router.patch("/profile", asyncHandler(async (req: AuthenticatedRequest, res) => {
  const { displayName, location, contact, photoKey = "" } = req.body ?? {};
  if (typeof displayName !== "string" || !displayName.trim() || displayName.length > 80 || typeof location !== "string" || location.length > 100 || typeof contact !== "string" || contact.length > 254) return res.status(400).json({ message: "Invalid profile fields" });
  if (typeof photoKey !== "string" || (photoKey && (!photoKey.startsWith("uploads/" + encodeURIComponent(req.user!.id) + "/") || !/^uploads\/[a-zA-Z0-9_-]+\/[a-f0-9-]{36}\.(jpg|png|webp|gif)$/.test(photoKey)))) return res.status(400).json({ message: "Invalid profile photo" });
  const profile = { displayName: displayName.trim(), location: location.trim(), contact: contact.trim(), photoKey };
  await putRecord(req.user!.id, "profile", profile); res.json(profile);
}));
/** Review a verified completed offer; the recipient is derived from the offer. */
router.post("/offers/:id/review", asyncHandler(async (req: AuthenticatedRequest, res) => {
  const { rating, comment } = req.body ?? {};
  const offer = await getOffer(req.user!.id, req.params.id);
  if (!offer || offer.status !== "completed") return res.status(404).json({ message: "Completed deal not found" });
  if (!Number.isInteger(rating) || rating < 1 || rating > 5 || typeof comment !== "string" || comment.length > 1000) return res.status(400).json({ message: "Invalid rating or comment" });
  try { res.status(201).json(await writeReview(offer, req.user!.id, rating, comment.trim())); }
  catch (error) { if (error instanceof Error && error.name === "TransactionCanceledException") return res.status(409).json({ message: "Review already submitted or deal changed" }); throw error; }
}));
/** Create and remove private block relationships, enforced on future chat and offer creation. */
router.post("/blocks", asyncHandler(async (req: AuthenticatedRequest, res) => {
  const { peerId } = req.body ?? {}; if (!validId(peerId) || peerId === req.user!.id) return res.status(400).json({ message: "Invalid account" });
  await putRecord(req.user!.id, "block#" + peerId, { peerId }); res.status(201).json({ blocked: true });
}));
router.get("/blocks", asyncHandler(async (req: AuthenticatedRequest, res) => { res.json({ data: (await listRecords(req.user!.id, "block#")).map(record => ({ peerId: record.peerId })) }); }));
router.delete("/blocks/:peerId", asyncHandler(async (req: AuthenticatedRequest, res) => { if (!validId(req.params.peerId)) return res.status(400).json({ message: "Invalid account" }); await deleteRecord(req.user!.id, "block#" + req.params.peerId); res.status(204).send(); }));
/** Record an abuse report under the authenticated reporter, for a later authorized moderation service. */
router.post("/reports", asyncHandler(async (req: AuthenticatedRequest, res) => {
  const { sellerId, productId, reason } = req.body ?? {};
  if (!validId(sellerId) || !validId(productId) || typeof reason !== "string" || !reason.trim() || reason.length > 1000) return res.status(400).json({ message: "Invalid report" });
  if (!await getProduct(sellerId, productId)) return res.status(404).json({ message: "Listing not found" });
  const id = randomUUID(); await putRecord("moderation#reports", "report#" + id, { id, reporterId: req.user!.id, sellerId, productId, reason: reason.trim(), status: "open", createdAt: new Date().toISOString() }); res.status(201).json({ id });
}));
/** Compare the verified Cognito group membership before reading reports. */
router.get("/admin/reports", asyncHandler(async (req: AuthenticatedRequest, res) => {
  if (!req.user?.groups?.includes("marketplace-admin")) return res.status(403).json({ message: "Administrator role required" });
  res.json({ data: await listRecords("moderation#reports", "report#") });
}));
router.patch("/admin/reports/:id", asyncHandler(async (req: AuthenticatedRequest, res) => {
  if (!req.user?.groups?.includes("marketplace-admin")) return res.status(403).json({ message: "Administrator role required" });
  const { status } = req.body ?? {}; if (!["open", "reviewed", "dismissed"].includes(status)) return res.status(400).json({ message: "Invalid report status" });
  const key = "report#" + req.params.id; const record = await getRecord("moderation#reports", key); if (!record) return res.status(404).json({ message: "Report not found" });
  const { userId: _owner, recordKey: _key, ...details } = record; await putRecord("moderation#reports", key, { ...details, status, reviewedBy: req.user.id, updatedAt: new Date().toISOString() }); res.json({ id: req.params.id, status });
}));
/** Derive seller analytics from the authoritative owned product and offer records. */
router.get("/dashboard", asyncHandler(async (req: AuthenticatedRequest, res) => {
  const userId = req.user!.id; const [listings, records] = await Promise.all([listProducts(userId), listRecords(userId, "offer#")]);
  const offers = records.map(record => record.offer as import("../models/marketplace").Offer).filter(offer => offer.sellerId === userId);
  res.json({ listings: listings.length, available: listings.filter(item => item.status === "available").length, reserved: listings.filter(item => item.status === "reserved").length, sold: listings.filter(item => item.status === "sold").length, pendingOffers: offers.filter(offer => offer.status === "pending").length, completedDeals: offers.filter(offer => offer.status === "completed").length, completedValue: offers.filter(offer => offer.status === "completed").reduce((sum, offer) => sum + offer.amount, 0) });
}));
/** Present persistent offer activity as an account feed; polling can recover updates after reconnect. */
router.get("/notifications", asyncHandler(async (req: AuthenticatedRequest, res) => {
  const records = await listRecords(req.user!.id, "offer#");
  const data = records.map(record => record.offer as import("../models/marketplace").Offer).sort((a,b) => b.updatedAt.localeCompare(a.updatedAt)).map(offer => ({ id: offer.id, name: offer.productName, status: offer.status, updatedAt: offer.updatedAt })); res.json({ data });
}));
/** Store a dispute linked to a completed or accepted deal; only participants can submit it. */
router.post("/offers/:id/dispute", asyncHandler(async (req: AuthenticatedRequest, res) => {
  const { reason } = req.body ?? {}; const offer = await getOffer(req.user!.id, req.params.id);
  if (!offer || !["accepted", "completed"].includes(offer.status)) return res.status(404).json({ message: "Deal not found" });
  if (typeof reason !== "string" || !reason.trim() || reason.length > 2000) return res.status(400).json({ message: "Invalid dispute reason" });
  const id = randomUUID(); await putRecord("moderation#reports", "report#" + id, { id, reporterId: req.user!.id, sellerId: offer.sellerId, productId: offer.productId, offerId: offer.id, reason: reason.trim(), status: "open", type: "dispute", createdAt: new Date().toISOString() }); res.status(201).json({ id });
}));
/** Record seller-provided tracking metadata on a reserved deal. Carrier delivery confirmation requires a future integration. */
router.post("/offers/:id/shipment", asyncHandler(async (req: AuthenticatedRequest, res) => {
  const { carrier, trackingNumber, version } = req.body ?? {}; const offer = await getOffer(req.user!.id, req.params.id);
  if (!offer) return res.status(404).json({message:"Deal not found"});
  if (version !== offer.version) return res.status(409).json({message:"Offer changed; refresh and try again"});
  if (typeof carrier !== "string" || !carrier.trim() || carrier.length > 100 || typeof trackingNumber !== "string" || !trackingNumber.trim() || trackingNumber.length > 150) return res.status(400).json({message:"Invalid tracking details"});
  try {const result = await shipOffer(req.user!.id, offer, carrier.trim(), trackingNumber.trim()); if (!result) return res.status(403).json({message:"Only the seller of an accepted offer can add shipment details"}); res.json(result);} catch(error) {if(error instanceof Error && error.name === "TransactionCanceledException") return res.status(409).json({message:"Offer changed; refresh and try again"}); throw error;}
}));
export default router;
