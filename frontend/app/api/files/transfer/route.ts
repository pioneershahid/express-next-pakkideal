import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/backend";
import { rejectCrossOrigin } from "@/lib/request-origin";
import { ownedEmulatorFileUrl } from "@/lib/emulator-file-transfer";

export const dynamic = "force-dynamic";
const MAX_BYTES = 10 * 1024 * 1024;

/** Require an enabled relay and verified user, validate the owner-specific signed URL, then forward PUT bytes or stream the GET response. Check upload origin, length and metadata before the network call. */
async function transfer(req: NextRequest) {
  if (process.env.FILE_RELAY_ENABLED !== "true") return NextResponse.json({ message: "File relay unavailable" }, { status: 404 });
  if (req.method === "PUT") {
    const rejected = rejectCrossOrigin(req.headers);
    if (rejected) return rejected;
  }
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    const url = ownedEmulatorFileUrl(req.nextUrl.searchParams.get("url"), user.id);
    if (!url) return NextResponse.json({ message: "Invalid file URL" }, { status: 400 });
    if (req.method === "PUT") {
      const size = Number(req.headers.get("content-length"));
      const contentType = req.headers.get("content-type");
      if (!Number.isSafeInteger(size) || size <= 0 || size > MAX_BYTES || !contentType) return NextResponse.json({ message: "Invalid file metadata" }, { status: 400 });
      const body = await req.arrayBuffer();
      if (body.byteLength !== size) return NextResponse.json({ message: "File length mismatch" }, { status: 400 });
      const result = await fetch(url, { method: "PUT", body, headers: { "Content-Type": contentType, "Content-Length": String(size) }, redirect: "error", cache: "no-store" });
      return new NextResponse(null, { status: result.status });
    }
    const result = await fetch(url, { redirect: "error", cache: "no-store" });
    return new NextResponse(result.body, { status: result.status, headers: { "Content-Type": "application/octet-stream", "Content-Disposition": "attachment", "X-Content-Type-Options": "nosniff", "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ message: "File transfer unavailable" }, { status: 502 });
  }
}

export const GET = transfer;
export const PUT = transfer;
