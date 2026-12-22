"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Camera, ImagePlus } from "lucide-react";
import { useRouter } from "next/navigation";
import { categories } from "@/lib/categories";
import { api } from "@/lib/client-api";
import type { Product, SignedUpload } from "@/lib/types";

/** Use optional product data to initialize controlled fields for editing; an absent product means create mode. Form state and busy/error flags drive rendering and save/delete actions. */
export default function ProductForm({ product }: { product?: Product }) {
  const router = useRouter();
  const [name, setName] = useState(product?.name ?? "");
  const [description, setDescription] = useState(product?.description ?? "");
  const [price, setPrice] = useState(product ? String(product.price / 100) : "");
  const [category, setCategory] = useState(product?.category ?? "other");
  const [location, setLocation] = useState(product?.location ?? "");
  const [condition, setCondition] = useState<Product["condition"]>(product?.condition ?? "good");
  const [status, setStatus] = useState<Product["status"]>(product?.status ?? "draft");
  const [imageKeys, setImageKeys] = useState(product?.imageKeys ?? []);
  const [photos, setPhotos] = useState<File[]>([]);
  const [previews,setPreviews] = useState<string[]>([]);
  useEffect(()=>{const urls=photos.map(photo=>URL.createObjectURL(photo));setPreviews(urls);return()=>urls.forEach(url=>URL.revokeObjectURL(url));},[photos]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  /** Prevent the form submission, choose POST or PATCH depending on whether an existing record was supplied, send validated form fields and handle the result or error. */
  async function save(event: FormEvent) {
    event.preventDefault(); setError(null); setMessage(null);
    const amount = Math.round(Number(price) * 100);
    if (!name.trim() || !price.trim() || !Number.isSafeInteger(amount) || amount < 0) { setError("Enter a name and a non-negative price."); return; }
    setBusy(true);
    try {
      const keys = [...imageKeys];
      if (keys.length + photos.length > 8) throw new Error("Choose at most eight photos");
      for (const photo of photos) {
        if (!["image/jpeg", "image/png", "image/webp", "image/gif"].includes(photo.type) || photo.size < 1 || photo.size > 10 * 1024 * 1024) throw new Error("Choose supported images up to 10 MiB each");
        const signed = await api<SignedUpload>("/api/files/signed-url", { method: "POST", body: JSON.stringify({ contentType: photo.type, size: photo.size }) });
        const transfer = await fetch(signed.uploadUrl, { method: signed.method, headers: signed.headers, body: photo });
        if (!transfer.ok) throw new Error("Photo upload failed");
        keys.push(signed.key);
        setImageKeys([...keys]);
        setPhotos(old=>old.filter(item=>item!==photo));
      }
      setImageKeys(keys); setPhotos([]);
      const saved = await api<Product>(product ? `/api/products/${encodeURIComponent(product.id)}` : "/api/products", { method: product ? "PATCH" : "POST", body: JSON.stringify({ name: name.trim(), description, price: amount, category, location: location || undefined, condition, status, imageKeys: keys }) });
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
  return <form className="feature-form product-editor" onSubmit={save}><div className="feature-card editor-section"><h2>Listing details</h2><p className="muted text-sm">Describe the item and make it easy to find.</p>
    {error && <p className="error" role="alert">{error}</p>}{message && <p role="status">{message}</p>}
    <label>Name<input value={name} onChange={(e) => setName(e.target.value)} required maxLength={120} /></label>
    <label>Description<textarea value={description} onChange={(e) => setDescription(e.target.value)} maxLength={2000} /></label>
    <div className="grid sm:grid-cols-2 gap-4"><label>Price (EUR)<input type="number" min="0" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} required /></label>
    <label>Category<select value={category} onChange={e => setCategory(e.target.value)}>{categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}<option value="other">Other</option></select></label></div>
    <div className="grid sm:grid-cols-2 gap-4"><label>Location<input value={location} onChange={e => setLocation(e.target.value)} required={status === "available"} maxLength={100} /></label>
    <label>Condition<select value={condition} onChange={e => setCondition(e.target.value as Product["condition"])}>{["new","like-new","good","fair"].map(c => <option key={c}>{c}</option>)}</select></label></div></div>
    <div className="feature-card editor-section"><h2>Publication</h2><label>Listing status<select value={status} onChange={e => setStatus(e.target.value as Product["status"])} disabled={product?.status === "reserved" || product?.status === "sold"}>{["draft","available","expired","reserved","sold"].map(c => <option key={c} disabled={c === "reserved" || c === "sold"}>{c}</option>)}</select></label><p className="muted text-sm">Available listings can be discovered by buyers. Drafts remain private.</p></div>
    <div className="feature-card editor-section"><h2>Photos</h2><p className="muted text-sm">Choose up to eight images. The first is your cover photo.</p><label className="upload-zone"><ImagePlus size={30}/> Product photos (up to 8)<input type="file" multiple accept="image/jpeg,image/png,image/webp,image/gif" onChange={e => setPhotos(Array.from(e.target.files ?? []))} disabled={busy} /></label>
    <div className="photo-preview-grid">{previews.map((url,index)=><div className="photo-preview" key={url}><img src={url} alt={"Selected photo "+(index+1)}/><button type="button" className="secondary-button" onClick={()=>setPhotos(old=>old.filter((_,i)=>i!==index))}>Remove</button></div>)}</div>
    {imageKeys.map((key,index) => <div className="activity-row" key={key}><span className="flex items-center gap-2"><Camera size={16}/> Saved photo {index + 1}</span> <button type="button" disabled={busy} onClick={() => setImageKeys(old => old.filter(value => value !== key))}>Remove</button></div>)}
    </div><div className="feature-actions"><button disabled={busy || product?.status === "reserved" || product?.status === "sold"}>{busy ? "Saving..." : product ? "Save changes" : "Create product"}</button>{product && <button className="danger" type="button" disabled={busy || product.status === "reserved" || product.status === "sold"} onClick={remove}>Delete product</button>}</div>
  </form>;
}

/**
 * ProductForm - Create, edit, publish or delete a seller listing.
 *
 * Optional product prop; controlled fields, EUR-to-cents conversion and photo previews.
 * Security: server validates ownership, price, file keys and publication status.
 * /products/new or ProductDetail -> ProductForm (optional product)
 *   |-- POST /api/files/signed-url -> signed upload URL -> storage
 *   |-- POST /api/products; PATCH/DELETE /api/products/[id]
 *   `-- navigation -> /products/[id] or /products
 */
