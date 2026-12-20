import { afterEach, describe, expect, it, vi } from "vitest";
import { rejectCrossOrigin } from "./request-origin";

afterEach(() => vi.unstubAllEnvs());

describe("Browser write origin", () => {
  it("allows the configured application origin and its referer", () => {
    vi.stubEnv("APP_ORIGIN", "https://tasks.example.com");
    expect(rejectCrossOrigin(new Headers({ origin: "https://tasks.example.com" }))).toBeNull();
    expect(rejectCrossOrigin(new Headers({ referer: "https://tasks.example.com/profile" }))).toBeNull();
  });
  it("rejects missing, opaque, or foreign origins", () => {
    vi.stubEnv("APP_ORIGIN", "http://localhost:4306");
    for (const origin of [undefined, "null", "http://localhost:3000", "https://other.example.com"]) {
      const headers = new Headers(origin ? { origin } : {});
      expect(rejectCrossOrigin(headers)?.status).toBe(403);
    }
  });
});
