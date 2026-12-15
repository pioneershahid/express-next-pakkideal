import { NextResponse } from "next/server";
import { AUTH_COOKIE_NAME } from "@/lib/backend";

export async function POST() {
  const response = NextResponse.json({ authenticated: false });
  response.cookies.delete(AUTH_COOKIE_NAME);
  return response;
}
