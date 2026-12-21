import { NextRequest } from "next/server";
import { proxy } from "@/lib/backend";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

/** Forward the blogs/[id] read to Express using the shared proxy, which supplies the session token and upstream status. */
export async function GET(_req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  return proxy(`/api/v1/blogs/${encodeURIComponent(id)}`);
}

/** Forward the partial blogs/[id] update with the encoded resource ID and JSON body; backend validation controls persistence. */
export async function PATCH(req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  return proxy(`/api/v1/blogs/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: await req.text(),
  });
}

/** Forward deletion of the encoded blogs/[id] resource to Express; the verified owner controls access. */
export async function DELETE(_req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  return proxy(`/api/v1/blogs/${encodeURIComponent(id)}`, { method: "DELETE" });
}
