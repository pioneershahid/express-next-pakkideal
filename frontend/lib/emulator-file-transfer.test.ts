import { afterEach, describe, expect, it, vi } from "vitest";
import { NextResponse } from "next/server";
import { adaptEmulatorFileResponse, ownedEmulatorFileUrl } from "./emulator-file-transfer";

const signed = "http://localhost.floci.io:4566/test-bucket/uploads/user-a/12345678-1234-1234-1234-123456789abc.png?X-Amz-Signature=test";
function configure() {
  vi.stubEnv("FILE_RELAY_ENABLED", "true");
  vi.stubEnv("AWS_ENDPOINT", "http://localhost.floci.io:4566");
  vi.stubEnv("UPLOADS_BUCKET", "test-bucket");
}

afterEach(() => vi.unstubAllEnvs());

describe("Emulator file transfer", () => {
  it("only accepts signed URLs for the configured emulator bucket and verified user", () => {
    configure();
    expect(ownedEmulatorFileUrl(signed, "user-a")?.href).toBe(signed);
    expect(ownedEmulatorFileUrl(signed, "user-b")).toBeNull();
    expect(ownedEmulatorFileUrl(signed.replace("localhost.floci.io", "other.example.test"), "user-a")).toBeNull();
    expect(ownedEmulatorFileUrl(signed.replace("test-bucket", "other-bucket"), "user-a")).toBeNull();
    expect(ownedEmulatorFileUrl(signed.split("?")[0], "user-a")).toBeNull();
  });
  it("rewrites the browser URL only when emulator relay is enabled", async () => {
    configure();
    const response = await adaptEmulatorFileResponse(NextResponse.json({ uploadUrl: signed }), "uploadUrl");
    expect((await response.json()).uploadUrl).toContain("/api/files/transfer?url=");
    vi.stubEnv("FILE_RELAY_ENABLED", "false");
    const direct = await adaptEmulatorFileResponse(NextResponse.json({ uploadUrl: signed }), "uploadUrl");
    expect((await direct.json()).uploadUrl).toBe(signed);
  });
});
