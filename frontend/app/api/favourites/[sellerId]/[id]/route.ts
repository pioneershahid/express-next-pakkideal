import { NextRequest } from "next/server";
import { proxy } from "@/lib/backend";
/** Remove the current user's saved listing. */
export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ sellerId: string; id: string }> }) { const { sellerId, id } = await params; return proxy("/api/v1/marketplace/favourites/" + encodeURIComponent(sellerId) + "/" + encodeURIComponent(id), { method: "DELETE" }); }
