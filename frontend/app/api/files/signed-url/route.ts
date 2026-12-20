import { NextRequest } from "next/server";
import { proxy } from "@/lib/backend";
import { adaptEmulatorFileResponse } from "@/lib/emulator-file-transfer";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  return adaptEmulatorFileResponse(await proxy("/api/v1/files/signed-url", { method: "POST", body: await req.text() }), "uploadUrl");
}
