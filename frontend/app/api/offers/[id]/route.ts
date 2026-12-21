import { NextRequest } from "next/server";
import { proxy } from "@/lib/backend";
/** Forward a versioned offer transition to the backend for authorization. */
export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) { const { id } = await params; return proxy("/api/v1/marketplace/offers/" + encodeURIComponent(id), { method: "POST", body: await req.text() }); }
