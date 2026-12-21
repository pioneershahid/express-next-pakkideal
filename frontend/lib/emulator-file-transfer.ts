import { NextResponse } from "next/server";

/** Encode the complete signed URL into a same-origin relay path so the browser can use HTTPS while the emulator stays on the internal network. */
export function relayEmulatorFileUrl(url: string): string {
  return `/api/files/transfer?url=${encodeURIComponent(url)}`;
}

/** Only rewrite successful signed URL responses when the relay is enabled. Preserve the upstream status and validate the expected URL field before returning JSON. */
export async function adaptEmulatorFileResponse(response: NextResponse, field: "uploadUrl" | "downloadUrl") {
  if (process.env.FILE_RELAY_ENABLED !== "true" || !response.ok) return response;
  const body = await response.json();
  if (typeof body[field] !== "string") return NextResponse.json({ message: "Invalid signed file response" }, { status: 502 });
  return NextResponse.json({ ...body, [field]: relayEmulatorFileUrl(body[field]) }, { status: response.status });
}

/** Parse the supplied URL and verify the configured endpoint, bucket, authenticated owner prefix, permitted object filename and signature parameter. Return null if any check fails. */
export function ownedEmulatorFileUrl(value: string | null, userId: string): URL | null {
  const endpoint = process.env.AWS_ENDPOINT;
  const bucket = process.env.UPLOADS_BUCKET;
  if (!value || !endpoint || !bucket || process.env.FILE_RELAY_ENABLED !== "true") return null;
  try {
    const url = new URL(value);
    const prefix = `/${bucket}/uploads/${encodeURIComponent(userId)}/`;
    if (url.origin !== new URL(endpoint).origin || url.username || url.password || url.hash || !url.pathname.startsWith(prefix)) return null;
    if (!/^[a-f0-9-]{36}\.(jpg|png|webp|gif|pdf)$/.test(url.pathname.slice(prefix.length)) || !url.searchParams.has("X-Amz-Signature")) return null;
    return url;
  } catch { return null; }
}
