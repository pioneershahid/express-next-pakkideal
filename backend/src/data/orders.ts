import { docClient, QueryCommand, GetCommand, PutCommand, UpdateCommand } from "../database/dynamoClient";
import { Order } from "../models/orders";

const tableName = process.env.ORDERS_TABLE ?? "tasks-dev-orders";
type OrderInput = Pick<Order, "productId" | "quantity" | "unitPrice" | "totalPrice">;

/** Map DynamoDB attributes to the typed order response, converting the stored ID and fields into the API representation. */
function toOrder(item: Record<string, unknown>): Order {
  return {
    id: String(item.orderId),
    userId: String(item.userId),
    productId: String(item.productId),
    quantity: Number(item.quantity),
    unitPrice: Number(item.unitPrice),
    totalPrice: Number(item.totalPrice),
    status: item.status as Order["status"],
    createdAt: String(item.createdAt),
  };
}

/** Query the authenticated user?s partition, following DynamoDB continuation keys until all order records have been read and converted. */
export async function listOrders(userId: string): Promise<Order[]> {
  const orders: Order[] = [];
  let startKey: Record<string, unknown> | undefined;
  do {
    const result = await docClient.send(new QueryCommand({
      TableName: tableName,
      KeyConditionExpression: "userId = :uid",
      ExpressionAttributeValues: { ":uid": userId },
      ExclusiveStartKey: startKey,
    }));
    orders.push(...(result.Items ?? []).map(toOrder));
    startKey = result.LastEvaluatedKey;
  } while (startKey);
  return orders;
}

/** Read the order using the authenticated owner and order ID as a composite key; use a consistent read and return null for a missing record. */
export async function getOrder(userId: string, orderId: string): Promise<Order | null> {
  const result = await docClient.send(new GetCommand({ TableName: tableName, Key: { userId, orderId }, ConsistentRead: true }));
  return result.Item ? toOrder(result.Item) : null;
}

// The caller-supplied idempotency key identifies an order within its owner partition.
/** Conditionally insert a pending order using the request idempotency key as its ID. On a duplicate, read the existing record and return it with created=false. */
export async function createOrder(userId: string, orderId: string, input: OrderInput): Promise<{ order: Order; created: boolean }> {
  const item = { userId, orderId, ...input, status: "pending", createdAt: new Date().toISOString() };
  try {
    await docClient.send(new PutCommand({ TableName: tableName, Item: item, ConditionExpression: "attribute_not_exists(orderId)" }));
    return { order: toOrder(item), created: true };
  } catch (error) {
    if (!(error instanceof Error) || error.name !== "ConditionalCheckFailedException") throw error;
    const existing = await getOrder(userId, orderId);
    if (!existing) throw error;
    return { order: existing, created: false };
  }
}

/** Conditionally transition pending or already cancelled orders to cancelled and return the updated record. A failed state condition returns null; other failures propagate. */
export async function cancelOrder(userId: string, orderId: string): Promise<Order | null> {
  try {
    const result = await docClient.send(new UpdateCommand({
      TableName: tableName,
      Key: { userId, orderId },
      ConditionExpression: "#status = :pending OR #status = :cancelled",
      UpdateExpression: "SET #status = :cancelled",
      ExpressionAttributeNames: { "#status": "status" },
      ExpressionAttributeValues: { ":pending": "pending", ":cancelled": "cancelled" },
      ReturnValues: "ALL_NEW",
    }));
    return result.Attributes ? toOrder(result.Attributes) : null;
  } catch (error) {
    if (error instanceof Error && error.name === "ConditionalCheckFailedException") return null;
    throw error;
  }
}
