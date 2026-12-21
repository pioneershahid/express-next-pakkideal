import { NextRequest } from "next/server";
import { proxy } from "@/lib/backend";
/** Submit a complaint linked to the participant's offer. */
export async function POST(req:NextRequest,{params}:{params:Promise<{id:string}>}) {const {id}=await params;return proxy("/api/v1/marketplace/offers/"+encodeURIComponent(id)+"/dispute",{method:"POST",body:await req.text()});}
