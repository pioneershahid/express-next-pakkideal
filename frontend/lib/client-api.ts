// Client-side JSON requests go through the same-origin Next.js API handlers.
/** Send a same-origin request from the browser; its session cookie travels automatically. The generic T describes the expected response; unsuccessful HTTP statuses become exceptions for component error handling. */
export async function api<T>(url: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  if (!headers.has("Content-Type")) headers.set("Content-Type", "application/json");
  const response = await fetch(url, { ...init, headers, cache: "no-store" });
  if (response.status === 204) return undefined as T;
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const details = Array.isArray(body.errors) ? `: ${body.errors.join(", ")}` : "";
    throw new Error(`${body.message ?? `Request failed (${response.status})`}${details}`);
  }
  return body as T;
}
