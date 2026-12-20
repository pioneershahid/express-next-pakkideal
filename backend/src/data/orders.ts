import { docClient, QueryCommand, GetCommand, PutCommand, UpdateCommand } from "../database/dynamoClient";
import { Order } from "../models/orders";

const tableName = process.env.ORDERS_TABLE ?? "tasks-dev-orders";
type OrderInput = Pick<Order, "productId" | "quantity" | "unitPrice" | "totalPrice">;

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

export async function getOrder(userId: string, orderId: string): Promise<Order | null> {
  const result = await docClient.send(new GetCommand({ TableName: tableName, Key: { userId, orderId }, ConsistentRead: true }));
  return result.Item ? toOrder(result.Item) : null;
}

// The caller-supplied idempotency key identifies an order within its owner partition.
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
