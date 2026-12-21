import { NextRequest } from "next/server";
import { proxy } from "@/lib/backend";
/** Remove a block from the current user's private block list. */
export async function DELETE(_req: NextRequest, { params }: { params: Promise<{id:string}> }) { const {id} = await params; return proxy("/api/v1/marketplace/blocks/" + encodeURIComponent(id), {method:"DELETE"}); }
