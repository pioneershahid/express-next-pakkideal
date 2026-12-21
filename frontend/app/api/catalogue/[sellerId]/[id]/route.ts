import { NextRequest } from "next/server";
import { proxy } from "@/lib/backend";
/** Resolve the public seller and listing keys for the detail request. */
export async function GET(_req: NextRequest, { params }: { params: Promise<{ sellerId: string; id: string }> }) { const { sellerId, id } = await params; return proxy("/api/v1/catalogue/" + encodeURIComponent(sellerId) + "/" + encodeURIComponent(id)); }
