import { NextRequest } from "next/server";
import { proxy } from "@/lib/backend";
/** Read or update the verified user's marketplace profile. */
export async function GET() { return proxy("/api/v1/marketplace/profile"); }
export async function PATCH(req: NextRequest) { return proxy("/api/v1/marketplace/profile", { method: "PATCH", body: await req.text() }); }
