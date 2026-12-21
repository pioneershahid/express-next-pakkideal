import { NextRequest } from "next/server";
import { proxy } from "@/lib/backend";
/** Forward the moderator's report status transition. */
export async function PATCH(req:NextRequest,{params}:{params:Promise<{id:string}>}) {const {id}=await params;return proxy("/api/v1/marketplace/admin/reports/"+encodeURIComponent(id),{method:"PATCH",body:await req.text()});}
