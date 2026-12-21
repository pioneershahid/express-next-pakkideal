import { randomUUID } from "crypto";
import { docClient, QueryCommand, GetCommand, PutCommand, UpdateCommand, DeleteCommand } from "../database/dynamoClient";
import { Blog } from "../models/blogs";

type BlogInput = Pick<Blog, "title" | "content" | "category" | "summary">;
const tableName = process.env.BLOGS_TABLE ?? "tasks-dev-blogs";

/** Map DynamoDB attributes to the typed blog response, converting the stored ID and fields into the API representation. */
function toBlog(item: Record<string, unknown>): Blog {
  return {
    id: String(item.blogId),
    authorId: String(item.userId),
    title: String(item.title),
    content: String(item.content),
    category: typeof item.category === "string" ? item.category : undefined,
    summary: typeof item.summary === "string" ? item.summary : undefined,
    createdAt: String(item.createdAt),
    updatedAt: typeof item.updatedAt === "string" ? item.updatedAt : undefined,
  };
}

/** Query the authenticated user?s partition, following DynamoDB continuation keys until all blog records have been read and converted. */
export async function listBlogs(userId: string): Promise<Blog[]> {
  const blogs: Blog[] = [];
  let startKey: Record<string, unknown> | undefined;
  do {
    const result = await docClient.send(new QueryCommand({
      TableName: tableName,
      KeyConditionExpression: "userId = :uid",
      ExpressionAttributeValues: { ":uid": userId },
      ExclusiveStartKey: startKey,
    }));
    blogs.push(...(result.Items ?? []).map(toBlog));
    startKey = result.LastEvaluatedKey;
  } while (startKey);
  return blogs;
}

/** Read one blog using its owner ID and resource ID as the composite key; return null when no item exists. */
export async function getBlog(userId: string, blogId: string): Promise<Blog | null> {
  const result = await docClient.send(new GetCommand({ TableName: tableName, Key: { userId, blogId } }));
  return result.Item ? toBlog(result.Item) : null;
}

/** Generate the resource ID and timestamp, persist the validated blog fields, and return the stored representation. */
export async function createBlog(userId: string, input: BlogInput): Promise<Blog> {
  const item = { userId, blogId: randomUUID(), ...input, createdAt: new Date().toISOString() };
  await docClient.send(new PutCommand({ TableName: tableName, Item: item, ConditionExpression: "attribute_not_exists(blogId)" }));
  return toBlog(item);
}

/** Build a DynamoDB update expression from the supplied fields, preserving omitted fields, and return the updated blog record. */
export async function updateBlog(userId: string, blogId: string, updates: Partial<BlogInput>): Promise<Blog | null> {
  const expressions = ["updatedAt = :updatedAt"];
  const names: Record<string, string> = {};
  const values: Record<string, unknown> = { ":updatedAt": new Date().toISOString() };
  for (const [field, value] of Object.entries(updates)) {
    if (value === undefined) continue;
    names[`#${field}`] = field;
    values[`:${field}`] = value;
    expressions.push(`#${field} = :${field}`);
  }
  if (expressions.length === 1) return getBlog(userId, blogId);
  try {
    const result = await docClient.send(new UpdateCommand({
      TableName: tableName,
      Key: { userId, blogId },
      ConditionExpression: "attribute_exists(blogId)",
      UpdateExpression: `SET ${expressions.join(", ")}`,
      ExpressionAttributeNames: names,
      ExpressionAttributeValues: values,
      ReturnValues: "ALL_NEW",
    }));
    return result.Attributes ? toBlog(result.Attributes) : null;
  } catch (error) {
    if (error instanceof Error && error.name === "ConditionalCheckFailedException") return null;
    throw error;
  }
}

/** Delete the resource using the authenticated owner and blog ID, then report whether the record existed. */
export async function deleteBlog(userId: string, blogId: string): Promise<boolean> {
  try {
    await docClient.send(new DeleteCommand({ TableName: tableName, Key: { userId, blogId }, ConditionExpression: "attribute_exists(blogId)" }));
    return true;
  } catch (error) {
    if (error instanceof Error && error.name === "ConditionalCheckFailedException") return false;
    throw error;
  }
}
