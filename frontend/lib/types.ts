export interface Task {
  id: string;
  userId?: string;
  name: string;
  completed: boolean;
  createdAt?: string;
}

export interface PaginatedTasks {
  data: Task[];
  total: number;
  page: number;
  limit: number;
}

export type TaskList = PaginatedTasks;

export interface Paginated<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export interface User {
  id: string;
  email?: string;
}

export interface Product {
  id: string;
  userId: string;
  name: string;
  description: string;
  price: number;
  createdAt: string;
}

export interface Blog {
  id: string;
  authorId: string;
  title: string;
  content: string;
  category?: string;
  summary?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface Order {
  id: string;
  userId: string;
  productId: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  status: "pending" | "cancelled";
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  receiverId: string;
  message: string;
  timestamp: string;
}

export interface Conversation {
  peerId: string;
  lastMessage: ChatMessage;
}

export interface ChatHistory {
  data: ChatMessage[];
  nextCursor: string | null;
}

export interface SignedUpload {
  key: string;
  uploadUrl: string;
  method: "PUT";
  headers: Record<string, string>;
  expiresIn: number;
}

export interface SignedDownload {
  key: string;
  downloadUrl: string;
  expiresIn: number;
}
