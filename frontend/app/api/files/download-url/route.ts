import { NextRequest } from "next/server";
import { proxy } from "@/lib/backend";
import { adaptEmulatorFileResponse } from "@/lib/emulator-file-transfer";

export const dynamic = "force-dynamic";

/** Forward the object key to Express for authorization and signing; adapt the response for the emulator relay when enabled. */
export async function GET(req: NextRequest) {
  return adaptEmulatorFileResponse(await proxy(`/api/v1/files/download-url${req.nextUrl.search}`), "downloadUrl");
}
