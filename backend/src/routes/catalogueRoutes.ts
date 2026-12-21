import { S3Client, GetObjectCommand } from "@aws-sdk/client-s3";
import { Readable } from "stream";
import { Router } from "express";
import { docClient, QueryCommand } from "../database/dynamoClient";
import { getRecord, listRecords } from "../data/marketplace";
import { getProduct } from "../data/products";
import { asyncHandler } from "../middleware/asyncHandler";
import { Product } from "../models/products";

const router = Router();
const endpoint = process.env.S3_ENDPOINT || process.env.AWS_ENDPOINT;
const storage = new S3Client({ region: process.env.AWS_REGION ?? "us-east-1", ...(endpoint ? { endpoint, forcePathStyle: true } : {}) });
const table = process.env.PRODUCTS_TABLE ?? "tasks-dev-products";

/** Project explicitly public listing fields; userId is the seller's public account identifier. */
function publicListing(product: Product) {
  return { id: product.id, sellerId: product.userId, name: product.name, description: product.description,
    price: product.price, currency: product.currency ?? "EUR", category: product.category,
    condition: product.condition, location: product.location, status: product.status, createdAt: product.createdAt,
    imageKeys: (product.imageKeys ?? []).map((_key, index) => String(index)) };
}

/** Query available listings using a bounded cursor and filter only the returned index page. */
router.get("/", asyncHandler(async (req, res) => {
  const { q, category, location, condition, sort, min, max, cursor } = req.query;
  const text = (value: unknown) => typeof value === "string" ? value.trim().toLowerCase() : "";
  const low = min === undefined || min === "" ? 0 : Number(min);
  const high = max === undefined || max === "" ? Number.MAX_SAFE_INTEGER : Number(max);
  if (!Number.isSafeInteger(low) || !Number.isSafeInteger(high) || low < 0 || high < low) return res.status(400).json({ message: "Invalid price range" });
  const byPrice = sort === "price-low" || sort === "price-high";
  let startKey: Record<string, unknown> | undefined;
  if (cursor !== undefined) {
    try {
      if (typeof cursor !== "string" || cursor.length > 1024) throw new Error();
      const key = JSON.parse(Buffer.from(cursor, "base64url").toString());
      if (key.status !== "available" || (byPrice ? typeof key.price !== "number" : typeof key.createdAt !== "string") || typeof key.userId !== "string" || typeof key.productId !== "string") throw new Error();
      startKey = key;
    } catch { return res.status(400).json({ message: "Invalid cursor" }); }
  }
  const result = await docClient.send(new QueryCommand({ TableName: table, IndexName: byPrice ? "listing-status-price" : "listing-status-created", KeyConditionExpression: "#status = :available", ExpressionAttributeNames: { "#status": "status" }, ExpressionAttributeValues: { ":available": "available" }, ScanIndexForward: sort === "oldest" || sort === "price-low", Limit: 50, ExclusiveStartKey: startKey }));
  // Re-read base records consistently because a recently reserved or withdrawn listing can remain in the index briefly.
  const current = await Promise.all((result.Items ?? []).map(item => getProduct(String(item.userId), String(item.productId))));
  const listings = current.filter((product): product is Product => !!product && product.status === "available")
    .filter(product => (!text(q) || text(product.name + " " + product.description).includes(text(q))) && (!text(category) || product.category === text(category)) && (!text(location) || text(product.location).includes(text(location))) && (!text(condition) || product.condition === text(condition)) && product.price >= low && product.price <= high);
  res.json({ data: listings.map(publicListing), nextCursor: result.LastEvaluatedKey ? Buffer.from(JSON.stringify(result.LastEvaluatedKey)).toString("base64url") : null });
}));

/** Read the authoritative listing and expose it only while it is available. */
router.get("/:sellerId/:id", asyncHandler(async (req, res) => {
  const product = await getProduct(req.params.sellerId, req.params.id);
  if (!product || product.status !== "available") return res.status(404).json({ message: "Listing unavailable" });
  const profile = await getRecord(product.userId, "profile");
  const reviews = (await listRecords(product.userId, "review#")).slice(-20).map(({ rating, comment, createdAt }) => ({ rating, comment, createdAt }));
  res.json({ ...publicListing(product), sellerName: profile?.displayName ?? "PakkiDeal seller", sellerPhoto: Boolean(profile?.photoKey), reviews });
}));
/** Stream a photo only when its key is attached to the available listing; the bucket remains private. */
router.get("/:sellerId/:id/images/:index", asyncHandler(async (req, res) => {
  const product = await getProduct(req.params.sellerId, req.params.id);
  const index = Number(req.params.index);
  const key = Number.isSafeInteger(index) && index >= 0 ? product?.imageKeys?.[index] : undefined;
  if (product?.status !== "available" || !key || !key.startsWith("uploads/" + encodeURIComponent(product.userId) + "/") || !process.env.UPLOADS_BUCKET) return res.status(404).end();
  try {
    const result = await storage.send(new GetObjectCommand({ Bucket: process.env.UPLOADS_BUCKET, Key: key }));
    const contentType = result.ContentType;
    if (!contentType || !["image/jpeg", "image/png", "image/webp", "image/gif"].includes(contentType) || !(result.Body instanceof Readable)) return res.status(404).end();
    res.set({ "Content-Type": contentType, "X-Content-Type-Options": "nosniff", "Cache-Control": "no-store" });
    result.Body.on("error", () => res.destroy()); result.Body.pipe(res);
  } catch (error) { if (error instanceof Error && ["NoSuchKey", "NotFound"].includes(error.name)) return res.status(404).end(); throw error; }
}));
/** Serve a seller's chosen public profile image only in the context of an available listing. */
router.get("/:sellerId/:id/seller-photo", asyncHandler(async (req, res) => {
  const product = await getProduct(req.params.sellerId, req.params.id);
  if (product?.status !== "available" || !process.env.UPLOADS_BUCKET) return res.status(404).end();
  const profile = await getRecord(product.userId, "profile"); const key = profile?.photoKey;
  if (typeof key !== "string" || !key.startsWith("uploads/" + encodeURIComponent(product.userId) + "/")) return res.status(404).end();
  try { const result = await storage.send(new GetObjectCommand({Bucket:process.env.UPLOADS_BUCKET,Key:key}));
    if (!result.ContentType || !["image/jpeg","image/png","image/webp","image/gif"].includes(result.ContentType) || !(result.Body instanceof Readable)) return res.status(404).end();
    res.set({"Content-Type":result.ContentType,"X-Content-Type-Options":"nosniff","Cache-Control":"no-store"}); result.Body.on("error",()=>res.destroy()); result.Body.pipe(res);
  } catch(error) {if(error instanceof Error && ["NoSuchKey","NotFound"].includes(error.name)) return res.status(404).end();throw error;}
}));
export default router;
