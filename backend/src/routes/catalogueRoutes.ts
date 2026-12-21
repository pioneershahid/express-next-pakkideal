import { Router } from "express";
import { docClient, QueryCommand } from "../database/dynamoClient";
import { getProduct, toProduct } from "../data/products";
import { asyncHandler } from "../middleware/asyncHandler";
import { Product } from "../models/products";

const router = Router();
const table = process.env.PRODUCTS_TABLE ?? "tasks-dev-products";

/** Project explicitly public listing fields; userId is the seller's public account identifier. */
function publicListing(product: Product) {
  return { id: product.id, sellerId: product.userId, name: product.name, description: product.description,
    price: product.price, currency: product.currency ?? "EUR", category: product.category,
    condition: product.condition, location: product.location, status: product.status, createdAt: product.createdAt,
    imageKeys: product.imageKeys ?? [] };
}

/** Query available listings using a bounded cursor and filter only the returned index page. */
router.get("/", asyncHandler(async (req, res) => {
  const { q, category, location, condition, sort, min, max, cursor } = req.query;
  const text = (value: unknown) => typeof value === "string" ? value.trim().toLowerCase() : "";
  const low = min === undefined || min === "" ? 0 : Number(min);
  const high = max === undefined || max === "" ? Number.MAX_SAFE_INTEGER : Number(max);
  if (!Number.isSafeInteger(low) || !Number.isSafeInteger(high) || low < 0 || high < low) return res.status(400).json({ message: "Invalid price range" });
  let startKey: Record<string, unknown> | undefined;
  if (cursor !== undefined) {
    try {
      if (typeof cursor !== "string" || cursor.length > 1024) throw new Error();
      const key = JSON.parse(Buffer.from(cursor, "base64url").toString());
      if (key.status !== "available" || typeof key.createdAt !== "string" || typeof key.userId !== "string" || typeof key.productId !== "string") throw new Error();
      startKey = key;
    } catch { return res.status(400).json({ message: "Invalid cursor" }); }
  }
  const result = await docClient.send(new QueryCommand({ TableName: table, IndexName: "listing-status-created", KeyConditionExpression: "#status = :available", ExpressionAttributeNames: { "#status": "status" }, ExpressionAttributeValues: { ":available": "available" }, ScanIndexForward: sort === "oldest", Limit: 50, ExclusiveStartKey: startKey }));
  // Re-read base records consistently because a recently reserved or withdrawn listing can remain in the index briefly.
  const current = await Promise.all((result.Items ?? []).map(item => getProduct(String(item.userId), String(item.productId))));
  const listings = current.filter((product): product is Product => !!product && product.status === "available")
    .filter(product => (!text(q) || text(product.name + " " + product.description).includes(text(q))) && (!text(category) || product.category === text(category)) && (!text(location) || text(product.location).includes(text(location))) && (!text(condition) || product.condition === text(condition)) && product.price >= low && product.price <= high);
  if (sort === "price-low") listings.sort((a,b) => a.price - b.price);
  if (sort === "price-high") listings.sort((a,b) => b.price - a.price);
  res.json({ data: listings.map(publicListing), nextCursor: result.LastEvaluatedKey ? Buffer.from(JSON.stringify(result.LastEvaluatedKey)).toString("base64url") : null });
}));

/** Read the authoritative listing and expose it only while it is available. */
router.get("/:sellerId/:id", asyncHandler(async (req, res) => {
  const product = await getProduct(req.params.sellerId, req.params.id);
  if (!product || product.status !== "available") return res.status(404).json({ message: "Listing unavailable" });
  res.json(publicListing(product));
}));
export default router;
