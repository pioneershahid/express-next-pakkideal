export interface Product {
  id: string;
  userId: string;
  name: string;
  description: string;
  // Price in minor currency units, e.g. cents.
  price: number;
  createdAt: string;
  category?: string;
  location?: string;
  condition?: "new" | "like-new" | "good" | "fair";
  currency?: "EUR";
  status?: "draft" | "available" | "reserved" | "sold" | "expired";
  imageKeys?: string[];
}
