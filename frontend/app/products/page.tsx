import PrivateFeature from "@/components/PrivateFeature";
import ProductBoard from "@/components/ProductListings/ProductBoard";

/** Render the products route using its feature component. The page supplies the feature?s initial view. */
export default function ProductsPage() { return <PrivateFeature title="Products"><ProductBoard /></PrivateFeature>; }

/**
 * ProductsPage - Browse seller products.
 *
 * No props; delegates feature content to the authenticated layout.
 * Security: backend enforces ownership.
 * /products -> PrivateFeature -> ProductBoard
 *   `-- GET /api/products
 */
