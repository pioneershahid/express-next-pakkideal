import { NextResponse } from "next/server";

// The deployment supplies the public application origin. Local browser requests use port 4306.
/** Compare the incoming Origin against the configured application origin so browser mutations from another website are rejected. Return a response for a rejected request or null to continue. */
export function rejectCrossOrigin(requestHeaders: Pick<Headers, "get">): NextResponse | null {
  const expected = process.env.APP_ORIGIN || "http://localhost:4306";
  const source = requestHeaders.get("origin") || requestHeaders.get("referer");
  try {
    if (source && new URL(source).origin === new URL(expected).origin) return null;
  } catch {
    // Invalid or opaque origins are rejected.
  }
  return NextResponse.json({ message: "Request origin is not allowed" }, { status: 403 });
}
