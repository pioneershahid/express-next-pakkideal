import { NextRequest } from "next/server";
import { proxy } from "@/lib/backend";
/** Send a review for a completed deal; the backend derives its recipient. */
export async function POST(req: NextRequest, { params }: { params: Promise<{id:string}> }) { const {id} = await params; return proxy("/api/v1/marketplace/offers/" + encodeURIComponent(id) + "/review", {method:"POST",body:await req.text()}); }
