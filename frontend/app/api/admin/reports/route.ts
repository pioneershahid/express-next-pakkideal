import { proxy } from "@/lib/backend";
/** The Express endpoint checks the verified Cognito admin group. */
export async function GET() { return proxy("/api/v1/marketplace/admin/reports"); }
