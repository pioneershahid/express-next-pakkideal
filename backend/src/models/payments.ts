export interface Payment {
  id: string;
  orderId: string;
  amount: number;
  status: string;
  createdAt: string;
}

export interface StripePaymentIntent {
  id: string;
  amount: number;
  currency: string;
  status: string;
  createdAt: string;
}

export interface StripeWebhookEvent {
  id: string;
  type: string;
  data: { object: unknown };
  createdAt: string;
}
