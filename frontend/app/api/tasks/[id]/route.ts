import { NextRequest } from "next/server";
import { proxy } from "@/lib/backend";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(_req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  return proxy(`/api/v1/tasks/${encodeURIComponent(id)}`);
}

export async function PUT(req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  return proxy(`/api/v1/tasks/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: await req.text(),
  });
}

export async function PATCH(req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  return proxy(`/api/v1/tasks/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: await req.text(),
  });
}

export async function DELETE(_req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  return proxy(`/api/v1/tasks/${encodeURIComponent(id)}`, { method: "DELETE" });
}
