import { Package, MapPin, Pencil } from "lucide-react";
import Link from "next/link";
import type { Product } from "@/lib/types";

/** Render a product from the typed API response and link to its detail page using its encoded ID. */
export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="feature-card">
      <div className="flex justify-between gap-3 mb-4"><Package size={23} className="text-brand"/><span className={"status-pill "+(product.status??"draft")}>{product.status??"draft"}</span></div><h2>{product.name}</h2>
      <p className="feature-description line-clamp-2">{product.description}</p>
      <p><strong>{(product.price / 100).toLocaleString("en-IE", { style: "currency", currency: "EUR" })}</strong></p>
      {product.location&&<p className="flex items-center gap-1 text-sm muted"><MapPin size={16}/>{product.location}</p>}<Link href={`/products/${encodeURIComponent(product.id)}`} className="market-text-link"><Pencil size={15}/> View and edit</Link>
    </article>
  );
}

/**
 * ProductCard - Display one seller-owned product.
 *
 * Prop: product; shows status, name, description, EUR price and optional location.
 * Security: product management API must enforce ownership.
 * ProductBoard -> ProductCard (product)
 *   `-- link -> /products/[id] -> ProductDetail
 */
