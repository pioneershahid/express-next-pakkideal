import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// ALB target group health check: /api/health
export function GET() {
  return NextResponse.json({ status: "Healthy" });
}
