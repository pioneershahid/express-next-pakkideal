import { NextRequest } from "next/server";
import { proxy } from "@/lib/backend";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

/** Await the Next.js dynamic route parameters and encode the task ID before forwarding a read. */
export async function GET(_req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  return proxy(`/api/v1/tasks/${encodeURIComponent(id)}`);
}

/** Forward the full editable task representation to Express after extracting the encoded ID. */
export async function PUT(req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  return proxy(`/api/v1/tasks/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: await req.text(),
  });
}

/** Forward the requested partial update without changing omitted fields. */
export async function PATCH(req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  return proxy(`/api/v1/tasks/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: await req.text(),
  });
}

/** Forward deletion for the encoded task ID; the backend checks ownership and returns the status. */
export async function DELETE(_req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  return proxy(`/api/v1/tasks/${encodeURIComponent(id)}`, { method: "DELETE" });
}
