import { NextRequest, NextResponse } from "next/server";
import { backendFetch } from "@/lib/backend";
/** Stream a validated listing image via the same-origin server rather than exposing storage credentials. */
export async function GET(_req: NextRequest, { params }: { params: Promise<{ sellerId: string; id: string; index: string }> }) { const { sellerId, id, index } = await params; const response = await backendFetch("/api/v1/catalogue/" + encodeURIComponent(sellerId) + "/" + encodeURIComponent(id) + "/images/" + encodeURIComponent(index)); return new NextResponse(response.body, { status: response.status, headers: { "Content-Type": response.headers.get("content-type") ?? "application/octet-stream", "X-Content-Type-Options": "nosniff", "Cache-Control": "no-store" } }); }
