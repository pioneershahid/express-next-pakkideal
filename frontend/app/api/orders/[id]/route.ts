import { NextRequest } from "next/server";
import { proxy } from "@/lib/backend";

export const dynamic = "force-dynamic";

/** Forward the orders/[id] read to Express using the shared proxy, which supplies the session token and upstream status. */
export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return proxy(`/api/v1/orders/${encodeURIComponent(id)}`);
}
