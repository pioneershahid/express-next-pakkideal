import PrivateFeature from "@/components/PrivateFeature";
import ProductDetail from "@/components/ProductPage";

/** Render the products/[id] route using its feature component. Await the route parameters and pass the resource ID to the detail component. */
export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) { const { id } = await params; return <PrivateFeature title="Product details"><ProductDetail key={id} id={id} /></PrivateFeature>; }

/**
 * ProductPage - Manage an existing listing.
 *
 * Input: async id route param, forwarded to the detail component.
 * Security: backend enforces ownership.
 * /products/[id] -> PrivateFeature -> ProductDetail (id)
 *   `-- GET/PATCH/DELETE /api/products/[id]
 */
