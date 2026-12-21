import { rejectCrossOrigin } from "@/lib/request-origin";
import { NextRequest, NextResponse } from "next/server";
import { AUTH_COOKIE_NAME } from "@/lib/backend";

/** Validate origin and expire the session cookie so subsequent requests have no stored ID token. */
export async function POST(req: NextRequest) {
  const rejected = rejectCrossOrigin(req.headers);
  if (rejected) return rejected;
  const response = NextResponse.json({ authenticated: false });
  response.cookies.delete(AUTH_COOKIE_NAME);
  return response;
}
