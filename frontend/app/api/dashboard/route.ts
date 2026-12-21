import { proxy } from "@/lib/backend";
/** Load dashboard for the current verified account. */
export async function GET() { return proxy("/api/v1/marketplace/dashboard"); }
