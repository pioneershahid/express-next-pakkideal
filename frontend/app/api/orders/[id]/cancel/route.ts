import { NextRequest } from "next/server";
import { proxy } from "@/lib/backend";

export const dynamic = "force-dynamic";

/** Forward the orders/[id]/cancel action to Express through the shared proxy with the submitted request data where required. */
export async function POST(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return proxy(`/api/v1/orders/${encodeURIComponent(id)}/cancel`, { method: "POST" });
}
