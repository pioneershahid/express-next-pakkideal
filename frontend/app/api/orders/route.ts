import { NextRequest, NextResponse } from "next/server";
import { proxy } from "@/lib/backend";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  return proxy(`/api/v1/orders${req.nextUrl.search}`);
}

export async function POST(req: NextRequest) {
  const key = req.headers.get("Idempotency-Key");
  if (!key) return NextResponse.json({ message: "Idempotency-Key required" }, { status: 400 });
  return proxy("/api/v1/orders", {
    method: "POST",
    headers: { "Idempotency-Key": key },
    body: await req.text(),
  });
}
