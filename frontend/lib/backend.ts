import { cookies, headers } from "next/headers";
import { NextResponse } from "next/server";
import type { User } from "./types";
import { cache } from "react";
import { rejectCrossOrigin } from "./request-origin";

const BACKEND_URL = process.env.BACKEND_URL ?? "http://localhost:3000";
export const AUTH_COOKIE_NAME = "tasks_id_token";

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

export const getCurrentUser = cache(async (): Promise<User | null> => {
  if (!(await cookies()).get(AUTH_COOKIE_NAME)?.value) return null;
  const response = await backendFetch("/api/v1/users/me");
  if (response.status === 401 || response.status === 403) return null;
  if (!response.ok) throw new Error(`Unable to verify identity (${response.status})`);
  return response.json();
});
