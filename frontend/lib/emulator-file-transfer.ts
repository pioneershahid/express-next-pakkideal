import { NextResponse } from "next/server";

export function relayEmulatorFileUrl(url: string): string {
  return `/api/files/transfer?url=${encodeURIComponent(url)}`;
}

export async function adaptEmulatorFileResponse(response: NextResponse, field: "uploadUrl" | "downloadUrl") {
  if (process.env.FILE_RELAY_ENABLED !== "true" || !response.ok) return response;
  const body = await response.json();
  if (typeof body[field] !== "string") return NextResponse.json({ message: "Invalid signed file response" }, { status: 502 });
  return NextResponse.json({ ...body, [field]: relayEmulatorFileUrl(body[field]) }, { status: response.status });
}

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
