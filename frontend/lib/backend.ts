import { cookies, headers } from "next/headers";
import { NextResponse } from "next/server";
import type { User } from "./types";
import { cache } from "react";
import { rejectCrossOrigin } from "./request-origin";

const BACKEND_URL = process.env.BACKEND_URL ?? "http://localhost:3000";
export const AUTH_COOKIE_NAME = "tasks_id_token";

/** Read the HttpOnly Cognito cookie on the server and translate it into an Authorization header for Express. RequestInit supplies the method and body; no-store ensures personalized data is fetched fresh. */
export async function backendFetch(path: string, init: RequestInit = {}) {
  const token = (await cookies()).get(AUTH_COOKIE_NAME)?.value ?? "";
  return fetch(`${BACKEND_URL}${path}`, {
    ...init,
    cache: "no-store",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(init.headers ?? {}),
    },
  });
}

/** Share one implementation across Next.js API handlers. Reject cross-origin mutations, forward the upstream HTTP status and JSON, handle empty 204 responses, and return 502 if Express cannot be reached. */
export async function proxy(path: string, init: RequestInit = {}) {
  try {
    if (init.method && !["GET", "HEAD", "OPTIONS"].includes(init.method.toUpperCase())) {
      const rejected = rejectCrossOrigin(await headers());
      if (rejected) return rejected;
    }
    const res = await backendFetch(path, init);
    if (res.status === 204) return new NextResponse(null, { status: 204 });
    const body = await res.json().catch(() => ({}));
    return NextResponse.json(body, { status: res.status });
  } catch {
    return NextResponse.json({ message: "Backend unreachable" }, { status: 502 });
  }
}

/** Verify the session through Express, using React cache to reuse the result within a server render. Missing or rejected credentials return null; infrastructure failures throw so the caller can display an error. */
export const getCurrentUser = cache(async (): Promise<User | null> => {
  if (!(await cookies()).get(AUTH_COOKIE_NAME)?.value) return null;
  const response = await backendFetch("/api/v1/users/me");
  if (response.status === 401 || response.status === 403) return null;
  if (!response.ok) throw new Error(`Unable to verify identity (${response.status})`);
  return response.json();
});
