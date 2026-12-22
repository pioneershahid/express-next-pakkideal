"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { api } from "@/lib/client-api";
import ProductForm from "./ProductForm";

/** Load the selected product by encoded ID and render its form after the response arrives; abort the request on cleanup. */
export default function ProductDetail({ id }: { id: string }) {
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    api<Product>(`/api/products/${encodeURIComponent(id)}`, { signal: controller.signal }).then(setProduct).catch((e) => { if (!controller.signal.aborted) setError(e.message); });
    return () => controller.abort();
  }, [id]);
  return <section><Link href="/products" className="market-text-link">Back to products</Link>{error && <p className="error" role="alert">{error}</p>}{!product && !error && <p>Loading product...</p>}{product && <ProductForm key={product.id} product={product} />}</section>;
}

/**
 * ProductDetail - Load a seller product for editing.
 *
 * Prop: id; fetches product, shows loading/error and renders form.
 * Security: backend enforces product ownership.
 * /products/[id] -> PrivateFeature -> ProductDetail (id)
 *   |-- GET /api/products/[id]
 *   |-- ProductForm (product)
 *   `-- link -> /products
 */
