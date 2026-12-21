export interface Offer {
  id: string;
  sellerId: string;
  buyerId: string;
  productId: string;
  productName: string;
  amount: number;
  currency: "EUR";
  status: "pending" | "accepted" | "rejected" | "completed" | "cancelled";
  proposedBy: string;
  version: number;
  updatedAt: string;
  shipment?: { carrier: string; trackingNumber: string; shippedAt: string };
}
