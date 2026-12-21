import { proxy } from "@/lib/backend";

export const dynamic = "force-dynamic";

/** Forward the users/me read to Express using the shared proxy, which supplies the session token and upstream status. */
export async function GET() {
  return proxy("/api/v1/users/me");
}
