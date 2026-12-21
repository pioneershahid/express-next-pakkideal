import { NextRequest, NextResponse } from "next/server";
import { proxy } from "@/lib/backend";

export const dynamic = "force-dynamic";

/** Forward the orders read to Express using the shared proxy, which supplies the session token and upstream status. */
export async function GET(req: NextRequest) {
  return proxy(`/api/v1/orders${req.nextUrl.search}`);
}

/** Forward the orders action to Express through the shared proxy with the submitted request data where required. */
export async function POST(req: NextRequest) {
  const key = req.headers.get("Idempotency-Key");
  if (!key) return NextResponse.json({ message: "Idempotency-Key required" }, { status: 400 });
  return proxy("/api/v1/orders", {
    method: "POST",
    headers: { "Idempotency-Key": key },
    body: await req.text(),
  });
}
