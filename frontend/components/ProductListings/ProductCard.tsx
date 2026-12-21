import Link from "next/link";
import type { Product } from "@/lib/types";

/** Render a product from the typed API response and link to its detail page using its encoded ID. */
export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="feature-card">
      <h2>{product.name}</h2>
      <p className="feature-description">{product.description}</p>
      <p><strong>{(product.price / 100).toLocaleString("en-IE", { style: "currency", currency: "EUR" })}</strong></p>
      <Link href={`/products/${encodeURIComponent(product.id)}`} className="market-text-link">View and edit</Link>
    </article>
  );
}
