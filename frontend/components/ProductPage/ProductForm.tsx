"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/client-api";
import type { Product } from "@/lib/types";

/** Use optional product data to initialize controlled fields for editing; an absent product means create mode. Form state and busy/error flags drive rendering and save/delete actions. */
export default function ProductForm({ product }: { product?: Product }) {
  const router = useRouter();
  const [name, setName] = useState(product?.name ?? "");
  const [description, setDescription] = useState(product?.description ?? "");
  const [price, setPrice] = useState(product ? String(product.price) : "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  /** Prevent the form submission, choose POST or PATCH depending on whether an existing record was supplied, send validated form fields and handle the result or error. */
  async function save(event: FormEvent) {
    event.preventDefault(); setError(null); setMessage(null);
    const amount = Number(price);
    if (!name.trim() || !price.trim() || !Number.isSafeInteger(amount) || amount < 0) { setError("Enter a name and a non-negative whole-number price."); return; }
    setBusy(true);
    try {
      const saved = await api<Product>(product ? `/api/products/${encodeURIComponent(product.id)}` : "/api/products", { method: product ? "PATCH" : "POST", body: JSON.stringify({ name: name.trim(), description, price: amount }) });
      if (product) setMessage("Product updated."); else router.push(`/products/${encodeURIComponent(saved.id)}`);
    } catch (e) { setError(e instanceof Error ? e.message : "Unable to save product"); } finally { setBusy(false); }
  }
  /** Confirm deletion, request DELETE using the encoded resource ID and navigate back to the list after success. */
  async function remove() {
    if (!product || !window.confirm("Delete this product?")) return;
    setBusy(true); setError(null); setMessage(null);
    try { await api<void>(`/api/products/${encodeURIComponent(product.id)}`, { method: "DELETE" }); router.push("/products"); }
    catch (e) { setError(e instanceof Error ? e.message : "Unable to delete product"); } finally { setBusy(false); }
  }
  return <form className="feature-form" onSubmit={save}>
    {error && <p className="error" role="alert">{error}</p>}{message && <p role="status">{message}</p>}
    <label>Name<input value={name} onChange={(e) => setName(e.target.value)} required maxLength={120} /></label>
    <label>Description<textarea value={description} onChange={(e) => setDescription(e.target.value)} maxLength={2000} /></label>
    <label>Price (minor units)<input type="number" min="0" step="1" value={price} onChange={(e) => setPrice(e.target.value)} required /></label>
    <div className="feature-actions"><button disabled={busy}>{busy ? "Saving..." : product ? "Save changes" : "Create product"}</button>{product && <button className="danger" type="button" disabled={busy} onClick={remove}>Delete product</button>}</div>
  </form>;
}
