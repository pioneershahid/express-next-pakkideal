import { NextRequest } from "next/server";
import { proxy } from "@/lib/backend";

export const dynamic = "force-dynamic";

/** Forward the products read to Express using the shared proxy, which supplies the session token and upstream status. */
export async function GET(req: NextRequest) {
  return proxy(`/api/v1/products${req.nextUrl.search}`);
}

/** Forward the products action to Express through the shared proxy with the submitted request data where required. */
export async function POST(req: NextRequest) {
  return proxy("/api/v1/products", { method: "POST", body: await req.text() });
}
