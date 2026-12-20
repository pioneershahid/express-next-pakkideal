import { proxy } from "@/lib/backend";

export const dynamic = "force-dynamic";

export async function GET() {
  return proxy("/api/v1/chat/conversations");
}
