import { NextRequest } from "next/server";
import { proxy } from "@/lib/backend";
/** Read the verified account's favourites. */
export async function GET() { return proxy("/api/v1/marketplace/favourites"); }
/** Forward the protected creation request. */
export async function POST(req: NextRequest) { return proxy("/api/v1/marketplace/favourites", { method: "POST", body: await req.text() }); }
