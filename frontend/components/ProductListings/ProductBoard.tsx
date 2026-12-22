"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Paginated, Product } from "@/lib/types";
import { api } from "@/lib/client-api";
import ProductCard from "./ProductCard";

/** Fetch a page of owned products based on page and retry state. Render loading, error, empty and populated results with links to create or edit. */
export default function ProductBoard() {
  const [page, setPage] = useState(1);
  const [result, setResult] = useState<Paginated<Product> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setResult(null);
    setError(null);
    api<Paginated<Product>>(`/api/products?page=${page}&limit=20`, { signal: controller.signal })
      .then(setResult).catch((e) => { if (!controller.signal.aborted) setError(e.message); });
    return () => controller.abort();
  }, [page, retry]);
  return (
    <section>
      <div className="feature-toolbar"><h2>Your listings</h2><Link className="market-action" href="/products/new">Place listing</Link></div>
      {error && <div className="error" role="alert">{error} <button onClick={() => setRetry((value) => value + 1)}>Retry</button></div>}
      {!result && !error && <p>Loading products...</p>}
      {result && (result.data.length === 0 ? <div className="market-empty empty-state"><h3>No listings yet</h3><p>Start selling by creating your first listing.</p><Link className="market-action" href="/products/new">Place listing</Link></div> : <div className="feature-grid">{result.data.map((product) => <ProductCard key={product.id} product={product} />)}</div>)}
      {result && <div className="feature-pagination"><button disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</button><span>Page {page} · {result.total} products</span><button disabled={page * result.limit >= result.total} onClick={() => setPage(page + 1)}>Next</button></div>}
    </section>
  );
}

/**
 * ProductBoard - Paginated seller-owned listings.
 *
 * Inputs: local page and retry state; shows loading, error, empty or product cards.
 * Security: backend authenticates seller and filters by ownership.
 * /products or /profile/manage-listings -> PrivateFeature -> ProductBoard
 *   |-- GET /api/products?page=<page>&limit=20
 *   |-- ProductCard (product) -> /products/[id]
 *   `-- link -> /products/new
 */
