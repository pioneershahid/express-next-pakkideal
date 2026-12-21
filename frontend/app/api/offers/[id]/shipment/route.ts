import { NextRequest } from "next/server";
import { proxy } from "@/lib/backend";
/** Forward seller-supplied shipment details and the displayed offer version. */
export async function POST(req:NextRequest,{params}:{params:Promise<{id:string}>}) {const {id}=await params;return proxy("/api/v1/marketplace/offers/"+encodeURIComponent(id)+"/shipment",{method:"POST",body:await req.text()});}
