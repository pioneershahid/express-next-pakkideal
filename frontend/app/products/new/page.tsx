import PrivateFeature from "@/components/PrivateFeature";
import ProductForm from "@/components/ProductPage/ProductForm";

/** Render the products/new route using its feature component. The page supplies the feature?s initial view. */
export default function NewProductPage() { return <PrivateFeature title="Place a listing"><ProductForm /></PrivateFeature>; }

/**
 * NewProductPage - Create a listing.
 *
 * No props; delegates feature content to the authenticated layout.
 * Security: backend enforces identity and file access.
 * /products/new -> PrivateFeature -> ProductForm
 *   `-- POST /api/products; POST /api/files/signed-url
 */
