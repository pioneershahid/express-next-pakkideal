import { randomUUID } from "crypto";
import { TransactWriteCommand } from "@aws-sdk/lib-dynamodb";
import { docClient, QueryCommand } from "../database/dynamoClient";
import { ChatMessage } from "../models/chat";

const tableName = process.env.CHAT_TABLE ?? "tasks-dev-chat";

/** Encode the other participant into the message sort-key prefix so a query can select one conversation. */
function peerPrefix(peerId: string): string {
  return `peer#${encodeURIComponent(peerId)}#`;
}

/** Map DynamoDB attributes to the typed chat response, converting the stored ID and fields into the API representation. */
function toMessage(item: Record<string, unknown>): ChatMessage {
  return {
    id: String(item.id),
    senderId: String(item.senderId),
    receiverId: String(item.receiverId),
    message: String(item.message),
    timestamp: String(item.timestamp),
  };
}

/** Generate the persisted message identity and timestamp, then write both participant copies atomically. Return the message only after the transaction succeeds. */
export async function saveMessage(senderId: string, receiverId: string, text: string): Promise<ChatMessage> {
  const message: ChatMessage = { id: randomUUID(), senderId, receiverId, message: text, timestamp: new Date().toISOString() };
  const suffix = `${message.timestamp}#${message.id}`;
  // Store one copy in each participant's partition atomically, making queries owner-scoped.
  await docClient.send(new TransactWriteCommand({ TransactItems: [
    { Put: { TableName: tableName, Item: { ...message, userId: senderId, messageKey: `${peerPrefix(receiverId)}${suffix}` }, ConditionExpression: "attribute_not_exists(messageKey)" } },
    { Put: { TableName: tableName, Item: { ...message, userId: receiverId, messageKey: `${peerPrefix(senderId)}${suffix}` }, ConditionExpression: "attribute_not_exists(messageKey)" } },
  ] }));
  return message;
}

/** Query the authenticated user?s partition for the selected peer, apply the cursor and limit, and return chronological messages plus the next cursor. */
export async function listMessages(userId: string, peerId: string, limit: number, before?: string): Promise<{ data: ChatMessage[]; nextCursor: string | null }> {
  const prefix = peerPrefix(peerId);
  const result = await docClient.send(new QueryCommand({
    TableName: tableName,
    KeyConditionExpression: "userId = :uid AND begins_with(messageKey, :prefix)",
    ExpressionAttributeValues: { ":uid": userId, ":prefix": prefix },
    ScanIndexForward: false,
    ConsistentRead: true,
    Limit: limit,
    ExclusiveStartKey: before ? { userId, messageKey: `${prefix}${before}` } : undefined,
  }));
  const cursor = result.LastEvaluatedKey?.messageKey;
  return { data: (result.Items ?? []).map(toMessage).reverse(), nextCursor: typeof cursor === "string" ? cursor.slice(prefix.length) : null };
}

/** Read the caller?s message partition and retain the newest message for each peer to build conversation previews. */
export async function listConversations(userId: string): Promise<{ peerId: string; lastMessage: ChatMessage }[]> {
  const latest = new Map<string, ChatMessage>();
  let startKey: Record<string, unknown> | undefined;
  do {
    const result = await docClient.send(new QueryCommand({
      TableName: tableName,
      KeyConditionExpression: "userId = :uid",
      ExpressionAttributeValues: { ":uid": userId },
      ScanIndexForward: false,
      ExclusiveStartKey: startKey,
    }));
    for (const item of result.Items ?? []) {
      const message = toMessage(item);
      const peerId = message.senderId === userId ? message.receiverId : message.senderId;
      if (!latest.has(peerId)) latest.set(peerId, message);
    }
    startKey = result.LastEvaluatedKey;
  } while (startKey);
  return Array.from(latest, ([peerId, lastMessage]) => ({ peerId, lastMessage }))
    .sort((a, b) => b.lastMessage.timestamp.localeCompare(a.lastMessage.timestamp));
}
