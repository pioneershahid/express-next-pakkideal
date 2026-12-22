import { randomUUID } from "crypto";
import { TransactWriteCommand } from "@aws-sdk/lib-dynamodb";
import { docClient, GetCommand, QueryCommand, PutCommand, DeleteCommand } from "../database/dynamoClient";
import { Offer } from "../models/marketplace";
import { Product } from "../models/products";

const table = process.env.MARKETPLACE_TABLE ?? "tasks-dev-marketplace";
const products = process.env.PRODUCTS_TABLE ?? "tasks-dev-products";
const offerKey = (id: string) => "offer#" + id;

/** Store a complete offer copy in each participant partition in the same transaction. */
export async function makeOffer(buyerId: string, listing: Product, amount: number): Promise<Offer> {
  const offer: Offer = { id: randomUUID(), buyerId, sellerId: listing.userId, productId: listing.id, productName: listing.name, amount, currency: "EUR", status: "pending", proposedBy: buyerId, version: 1, updatedAt: new Date().toISOString() };
  await docClient.send(new TransactWriteCommand({ TransactItems: [
    { ConditionCheck: { TableName: products, Key: { userId: listing.userId, productId: listing.id }, ConditionExpression: "#status = :available", ExpressionAttributeNames: { "#status": "status" }, ExpressionAttributeValues: { ":available": "available" } } },
    ...[buyerId, listing.userId].map(userId => ({ Put: { TableName: table, Item: { userId, recordKey: offerKey(offer.id), offer }, ConditionExpression: "attribute_not_exists(recordKey)" } }))
  ] }));
  return offer;
}

/** Query only records owned by the verified participant, using a prefix for the record type. */
export async function listRecords(userId: string, prefix: string) {
  const records: Record<string, unknown>[] = [];
  let startKey: Record<string, unknown> | undefined;
  do {
    const result = await docClient.send(new QueryCommand({ TableName: table, KeyConditionExpression: "userId = :uid AND begins_with(recordKey, :prefix)", ExpressionAttributeValues: { ":uid": userId, ":prefix": prefix }, ExclusiveStartKey: startKey, ConsistentRead: true }));
    records.push(...(result.Items ?? []));
    startKey = result.LastEvaluatedKey;
  } while (startKey);
  return records;
}

/** A participant can load their own offer copy using a consistent read. */
export async function getOffer(userId: string, id: string): Promise<Offer | null> {
  const result = await docClient.send(new GetCommand({ TableName: table, Key: { userId, recordKey: offerKey(id) }, ConsistentRead: true }));
  return (result.Item?.offer as Offer | undefined) ?? null;
}

/** Apply turn-taking and state rules, then conditionally update both copies and the listing atomically. */
export async function changeOffer(userId: string, offer: Offer, action: string, amount?: number): Promise<Offer | null> {
  const next = { ...offer, version: offer.version + 1, updatedAt: new Date().toISOString() };
  if (![offer.buyerId, offer.sellerId].includes(userId)) return null;
  if (offer.status === "pending" && userId !== offer.proposedBy && action === "counter" && amount !== undefined) { next.amount = amount; next.proposedBy = userId; }
  else if (offer.status === "pending" && userId !== offer.proposedBy && action === "accept") next.status = "accepted";
  else if (offer.status === "pending" && userId !== offer.proposedBy && action === "reject") next.status = "rejected";
  else if (offer.status === "pending" && action === "cancel") next.status = "cancelled";
  else if (offer.status === "accepted" && userId === offer.buyerId && action === "complete") next.status = "completed";
  else if (offer.status === "accepted" && action === "cancel") next.status = "cancelled";
  else return null;
  const transaction = new TransactWriteCommand({ TransactItems: [
    ...[offer.buyerId, offer.sellerId].map(participant => ({ Put: { TableName: table, Item: { userId: participant, recordKey: offerKey(offer.id), offer: next }, ConditionExpression: "#offer.#version = :version", ExpressionAttributeNames: { "#offer": "offer", "#version": "version" }, ExpressionAttributeValues: { ":version": offer.version } } })),
    ...(next.status === "accepted" || offer.status === "accepted" ? [{ Update: { TableName: products, Key: { userId: offer.sellerId, productId: offer.productId }, ConditionExpression: offer.status === "accepted" ? "#status = :expected AND acceptedOfferId = :offerId" : "#status = :expected", UpdateExpression: "SET #status = :status, acceptedOfferId = :newOfferId", ExpressionAttributeNames: { "#status": "status" }, ExpressionAttributeValues: { ":expected": offer.status === "accepted" ? "reserved" : "available", ":status": next.status === "accepted" ? "reserved" : next.status === "completed" ? "sold" : "available", ":newOfferId": next.status === "cancelled" ? "" : offer.id, ...(offer.status === "accepted" ? { ":offerId": offer.id } : {}) } } }] : [])
  ] });
  await docClient.send(transaction);
  return next;
}

/** Persist a private record in the caller's partition. */
export async function putRecord(userId: string, recordKey: string, value: Record<string, unknown>) {
  await docClient.send(new PutCommand({ TableName: table, Item: { userId, recordKey, ...value } }));
}
/** Remove a private record using its exact owner and key. */
export async function deleteRecord(userId: string, recordKey: string) {
  await docClient.send(new DeleteCommand({ TableName: table, Key: { userId, recordKey } }));
}

/** Read a specific private record without scanning unrelated users. */
export async function getRecord(userId: string, recordKey: string) {
  const result = await docClient.send(new GetCommand({ TableName: table, Key: { userId, recordKey }, ConsistentRead: true }));
  return result.Item ?? null;
}

/** A review can be created only once by each participant after a confirmed deal. */
export async function writeReview(offer: Offer, reviewerId: string, rating: number, comment: string) {
  const targetId = offer.buyerId === reviewerId ? offer.sellerId : offer.buyerId;
  const review = { reviewerId, targetId, offerId: offer.id, rating, comment, createdAt: new Date().toISOString() };
  await docClient.send(new TransactWriteCommand({ TransactItems: [
    { ConditionCheck: { TableName: table, Key: { userId: reviewerId, recordKey: offerKey(offer.id) }, ConditionExpression: "#offer.#status = :completed", ExpressionAttributeNames: { "#offer": "offer", "#status": "status" }, ExpressionAttributeValues: { ":completed": "completed" } } },
    { Put: { TableName: table, Item: { userId: targetId, recordKey: "review#" + offer.id + "#" + reviewerId, ...review }, ConditionExpression: "attribute_not_exists(recordKey)" } }
  ] }));
  return review;
}

/** Check both directions of the block relationship before allowing a new interaction. */
export async function blocked(first: string, second: string) {
  const [a, b] = await Promise.all([getRecord(first, "block#" + second), getRecord(second, "block#" + first)]);
  return Boolean(a || b);
}

/** The seller can attach shipment details to an accepted deal. Update both participant copies with version checks. */
export async function shipOffer(userId: string, offer: Offer, carrier: string, trackingNumber: string): Promise<Offer | null> {
  if (offer.sellerId !== userId || offer.status !== "accepted") return null;
  const next = { ...offer, shipment: { carrier, trackingNumber, shippedAt: new Date().toISOString() }, version: offer.version + 1, updatedAt: new Date().toISOString() };
  await docClient.send(new TransactWriteCommand({ TransactItems: [offer.buyerId, offer.sellerId].map(participant => ({ Put: { TableName: table, Item: { userId: participant, recordKey: offerKey(offer.id), offer: next }, ConditionExpression: "#offer.#version = :version", ExpressionAttributeNames: { "#offer": "offer", "#version": "version" }, ExpressionAttributeValues: { ":version": offer.version } } })) }));
  return next;
}

/** Return peers with an accepted or completed deal owned by the caller. */
export async function chatPeers(userId: string): Promise<string[]> {
  const records = await listRecords(userId, "offer#");
  const peers = new Set<string>();
  for (const record of records) {
    const offer = record.offer as Offer;
    if (!offer || !["accepted", "completed"].includes(offer.status)) continue;
    if (offer.buyerId === userId) peers.add(offer.sellerId);
    if (offer.sellerId === userId) peers.add(offer.buyerId);
  }
  return [...peers];
}
