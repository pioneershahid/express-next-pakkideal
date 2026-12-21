import { NextRequest, NextResponse } from "next/server";
import { backendFetch } from "@/lib/backend";
/** Stream a seller's public profile photo through the same-origin backend path. */
export async function GET(_req:NextRequest,{params}:{params:Promise<{sellerId:string;id:string}>}) {const {sellerId,id}=await params;const response=await backendFetch("/api/v1/catalogue/"+encodeURIComponent(sellerId)+"/"+encodeURIComponent(id)+"/seller-photo");return new NextResponse(response.body,{status:response.status,headers:{"Content-Type":response.headers.get("content-type")??"application/octet-stream","X-Content-Type-Options":"nosniff","Cache-Control":"no-store"}});}
