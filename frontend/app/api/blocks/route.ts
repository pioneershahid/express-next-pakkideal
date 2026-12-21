import { NextRequest } from "next/server";
import { proxy } from "@/lib/backend";
/** Forward the authenticated trust and safety action. */
export async function POST(req: NextRequest) { return proxy("/api/v1/marketplace/blocks", { method: "POST", body: await req.text() }); }
export async function GET() { return proxy("/api/v1/marketplace/blocks"); }
