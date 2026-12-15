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
