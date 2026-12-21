import { randomUUID } from "crypto";
import { docClient, QueryCommand, GetCommand, PutCommand, UpdateCommand, DeleteCommand } from "../database/dynamoClient";
import { Product } from "../models/products";

type ProductInput = Pick<Product, "name" | "description" | "price">;
const tableName = process.env.PRODUCTS_TABLE ?? "tasks-dev-products";

/** Map DynamoDB attributes to the typed product response, converting the stored ID and fields into the API representation. */
function toProduct(item: Record<string, unknown>): Product {
  return {
    id: String(item.productId),
    userId: String(item.userId),
    name: String(item.name),
    description: String(item.description),
    price: Number(item.price),
    createdAt: String(item.createdAt),
  };
}

/** Query the authenticated user?s partition, following DynamoDB continuation keys until all product records have been read and converted. */
export async function listProducts(userId: string): Promise<Product[]> {
  const products: Product[] = [];
  let startKey: Record<string, unknown> | undefined;
  do {
    const result = await docClient.send(new QueryCommand({
      TableName: tableName,
      KeyConditionExpression: "userId = :uid",
      ExpressionAttributeValues: { ":uid": userId },
      ExclusiveStartKey: startKey,
    }));
    products.push(...(result.Items ?? []).map(toProduct));
    startKey = result.LastEvaluatedKey;
  } while (startKey);
  return products;
}

/** Read one product using its owner ID and resource ID as the composite key; return null when no item exists. */
export async function getProduct(userId: string, productId: string): Promise<Product | null> {
  const result = await docClient.send(new GetCommand({ TableName: tableName, Key: { userId, productId } }));
  return result.Item ? toProduct(result.Item) : null;
}

/** Generate the resource ID and timestamp, persist the validated product fields, and return the stored representation. */
export async function createProduct(userId: string, input: ProductInput): Promise<Product> {
  const item = { userId, productId: randomUUID(), ...input, createdAt: new Date().toISOString() };
  await docClient.send(new PutCommand({
    TableName: tableName,
    Item: item,
    ConditionExpression: "attribute_not_exists(productId)",
  }));
  return toProduct(item);
}

/** Build a DynamoDB update expression from the supplied fields, preserving omitted fields, and return the updated product record. */
export async function updateProduct(userId: string, productId: string, updates: Partial<ProductInput>): Promise<Product | null> {
  const expressions: string[] = [];
  const names: Record<string, string> = {};
  const values: Record<string, unknown> = {};
  for (const [field, value] of Object.entries(updates)) {
    if (value === undefined) continue;
    names[`#${field}`] = field;
    values[`:${field}`] = value;
    expressions.push(`#${field} = :${field}`);
  }
  if (!expressions.length) return getProduct(userId, productId);
  try {
    const result = await docClient.send(new UpdateCommand({
      TableName: tableName,
      Key: { userId, productId },
      ConditionExpression: "attribute_exists(productId)",
      UpdateExpression: `SET ${expressions.join(", ")}`,
      ExpressionAttributeNames: names,
      ExpressionAttributeValues: values,
      ReturnValues: "ALL_NEW",
    }));
    return result.Attributes ? toProduct(result.Attributes) : null;
  } catch (error) {
    if (error instanceof Error && error.name === "ConditionalCheckFailedException") return null;
    throw error;
  }
}

/** Delete the resource using the authenticated owner and product ID, then report whether the record existed. */
export async function deleteProduct(userId: string, productId: string): Promise<boolean> {
  try {
    await docClient.send(new DeleteCommand({
      TableName: tableName,
      Key: { userId, productId },
      ConditionExpression: "attribute_exists(productId)",
    }));
    return true;
  } catch (error) {
    if (error instanceof Error && error.name === "ConditionalCheckFailedException") return false;
    throw error;
  }
}
