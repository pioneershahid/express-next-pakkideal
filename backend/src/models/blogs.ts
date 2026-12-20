export interface Blog {
  id: string;
  title: string;
  content: string;
  authorId: string;
  category?: string;
  summary?: string;
  createdAt: string;
  updatedAt?: string;
}
