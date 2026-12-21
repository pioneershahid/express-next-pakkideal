import { NextRequest } from "next/server";
import { proxy } from "@/lib/backend";
import { adaptEmulatorFileResponse } from "@/lib/emulator-file-transfer";

export const dynamic = "force-dynamic";

/** Forward file metadata to Express to obtain an owner-scoped signed upload URL; adapt the response for the emulator relay when enabled. */
export async function POST(req: NextRequest) {
  return adaptEmulatorFileResponse(await proxy("/api/v1/files/signed-url", { method: "POST", body: await req.text() }), "uploadUrl");
}
