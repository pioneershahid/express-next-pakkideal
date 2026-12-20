// models/task.ts defines the Task interface. routes/taskRoutes.ts handles HTTP requests, validation, status codes and filtering.
// The data module handles persistence. That division makes it possible to change persistence details independently of the React UI.

// A request currently intended to list tasks travels through these files:

// Browser /api/tasks?limit=20
//   -> frontend/app/api/tasks/route.ts
//   -> frontend/lib/backend.ts (adds Cognito bearer token)
//   -> Express app.ts (mounts router and auth)
//   -> middleware/auth.ts (verifies token, assigns req.user.id)
//   -> routes/taskRoutes.ts (calls listTasks)
//   -> data/tasks.ts (queries by userId)
//   -> DynamoDB tasks table
//   -> JSON response back to the browser

// The authenticated user ID comes from the verified Cognito sub. Every task lookup uses the user ID and task ID together. Follow the same ownership pattern for private new resources.

import { randomUUID } from "crypto";
import { docClient, QueryCommand, GetCommand, UpdateCommand, DeleteCommand, PutCommand } from "../database/dynamoClient";
import { Task } from "../models/task";

const tableName = process.env.TASKS_TABLE ?? "tasks-dev-tasks";

function toTask(item: Record<string, unknown>): Task {
  return {
    id: String(item.taskId),
    userId: String(item.userId),
    name: String(item.name),
    completed: Boolean(item.completed),
    createdAt: String(item.createdAt ?? ""),
  };
}

export async function listTasks(userId: string): Promise<Task[]> {
  const res = await docClient.send(
    new QueryCommand({
      TableName: tableName,
      KeyConditionExpression: "userId = :uid",
      ExpressionAttributeValues: { ":uid": userId },
    })
  );
  return (res.Items ?? []).map(toTask);
}

export async function getTask(userId: string, taskId: string): Promise<Task | null> {
  const res = await docClient.send(
    new GetCommand({
      TableName: tableName,
      Key: { userId, taskId },
    })
  );
  return res.Item ? toTask(res.Item) : null;
}

export async function createTask(
  userId: string,
  name: string,
  completed = false
): Promise<Task> {
  const taskId = randomUUID();
  const createdAt = new Date().toISOString();
  const item = { userId, taskId, name, completed, createdAt };

  await docClient.send(
    new PutCommand({
      TableName: tableName,
      Item: item,
    })
  );

  return { id: taskId, userId, name, completed, createdAt };
}

export async function updateTask(
  userId: string,
  taskId: string,
  updates: { name?: string; completed?: boolean }
): Promise<Task | null> {
  const existing = await getTask(userId, taskId);
  if (!existing) return null;

  const expressions: string[] = [];
  const names: Record<string, string> = {};
  const values: Record<string, unknown> = {};

  if (updates.name !== undefined) {
    expressions.push("#name = :name");
    names["#name"] = "name";
    values[":name"] = updates.name;
  }
  if (updates.completed !== undefined) {
    expressions.push("completed = :completed");
    values[":completed"] = updates.completed;
  }

  if (expressions.length === 0) return existing;

  const res = await docClient.send(
    new UpdateCommand({
      TableName: tableName,
      Key: { userId, taskId },
      UpdateExpression: `SET ${expressions.join(", ")}`,
      ExpressionAttributeNames: Object.keys(names).length > 0 ? names : undefined,
      ExpressionAttributeValues: values,
      ReturnValues: "ALL_NEW",
    })
  );

  return res.Attributes ? toTask(res.Attributes) : null;
}

export async function deleteTask(userId: string, taskId: string): Promise<boolean> {
  const existing = await getTask(userId, taskId);
  if (!existing) return false;

  await docClient.send(
    new DeleteCommand({
      TableName: tableName,
      Key: { userId, taskId },
    })
  );
  return true;
}
