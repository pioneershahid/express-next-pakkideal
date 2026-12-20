import { NextRequest } from "next/server";
import { proxy } from "@/lib/backend";

export const dynamic = "force-dynamic";

type Ctx = { params: { id: string } };

export async function GET(_req: NextRequest, { params }: Ctx) {
  return proxy(`/api/v1/products/${encodeURIComponent(params.id)}`);
}

export async function PATCH(req: NextRequest, { params }: Ctx) {
  return proxy(`/api/v1/products/${encodeURIComponent(params.id)}`, {
    method: "PATCH",
    body: await req.text(),
  });
}

export async function DELETE(_req: NextRequest, { params }: Ctx) {
  return proxy(`/api/v1/products/${encodeURIComponent(params.id)}`, { method: "DELETE" });
}
