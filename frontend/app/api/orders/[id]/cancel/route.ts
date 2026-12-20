import { NextRequest } from "next/server";
import { proxy } from "@/lib/backend";

export const dynamic = "force-dynamic";

export async function POST(_req: NextRequest, { params }: { params: { id: string } }) {
  return proxy(`/api/v1/orders/${encodeURIComponent(params.id)}/cancel`, { method: "POST" });
}
