import { NextRequest } from "next/server";
import { proxy } from "@/lib/backend";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest, { params }: { params: Promise<{ peerId: string }> }) {
  const { peerId } = await params;
  return proxy(`/api/v1/chat/conversations/${encodeURIComponent(peerId)}/messages${req.nextUrl.search}`);
}
