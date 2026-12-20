import Link from "next/link";
import type { Product } from "@/lib/types";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="feature-card">
      <h2>{product.name}</h2>
      <p className="feature-description">{product.description}</p>
      <p><strong>{product.price.toLocaleString()}</strong> minor units</p>
      <Link href={`/products/${encodeURIComponent(product.id)}`} className="market-text-link">View and edit</Link>
    </article>
  );
}
