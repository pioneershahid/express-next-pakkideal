import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// ALB target group health check: /api/health
/** Return the frontend health response for the load balancer. */
export function GET() {
  return NextResponse.json({ status: "Healthy" });
}
