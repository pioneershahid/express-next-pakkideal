import { NextRequest } from "next/server";
import { proxy } from "@/lib/backend";
/** Forward public search and pagination to Express. */
export async function GET(req: NextRequest) { return proxy("/api/v1/catalogue" + req.nextUrl.search); }
