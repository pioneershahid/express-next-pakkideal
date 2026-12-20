export interface Product {
  id: string;
  userId: string;
  name: string;
  description: string;
  // Price in minor currency units, e.g. cents.
  price: number;
  createdAt: string;
}
