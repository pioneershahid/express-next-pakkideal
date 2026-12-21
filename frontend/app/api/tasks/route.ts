import { NextRequest } from "next/server";
import { proxy } from "@/lib/backend";

export const dynamic = "force-dynamic";

/** Forward the browser query string, including filter and pagination, to the protected Express endpoint. */
export async function GET(req: NextRequest) {
  return proxy(`/api/v1/tasks${req.nextUrl.search}`);
}

/** Read the incoming JSON body as text and forward it with POST; Express validates and persists it. */
export async function POST(req: NextRequest) {
  return proxy("/api/v1/tasks", { method: "POST", body: await req.text() });
}
