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
