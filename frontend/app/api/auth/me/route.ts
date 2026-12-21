import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/backend";

export const dynamic = "force-dynamic";

/** Resolve the verified current identity and return session information to the browser. */
export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ authenticated: false }, { status: 401 });
    return NextResponse.json({ authenticated: true, email: user.email ?? null, sub: user.id });
  } catch {
    return NextResponse.json({ message: "Unable to verify identity" }, { status: 502 });
  }
}
