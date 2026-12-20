import { NextRequest } from "next/server";
import { proxy } from "@/lib/backend";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest, { params }: { params: { peerId: string } }) {
  return proxy(`/api/v1/chat/conversations/${encodeURIComponent(params.peerId)}/messages${req.nextUrl.search}`);
}
