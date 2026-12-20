import { NextRequest } from "next/server";
import { proxy } from "@/lib/backend";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  return proxy(`/api/v1/products${req.nextUrl.search}`);
}

export async function POST(req: NextRequest) {
  return proxy("/api/v1/products", { method: "POST", body: await req.text() });
}
