import { NextRequest } from "next/server";
import { proxy } from "@/lib/backend";

export const dynamic = "force-dynamic";

// GET /api/tasks?completed=true&q=deploy  ->  backend GET /api/v1/tasks?...
export async function GET(req: NextRequest) {
  return proxy(`/api/v1/tasks${req.nextUrl.search}`);
}

// POST /api/tasks
export async function POST(req: NextRequest) {
  return proxy("/api/v1/tasks", { method: "POST", body: await req.text() });
}
