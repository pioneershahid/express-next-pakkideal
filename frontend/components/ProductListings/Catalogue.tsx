"use client";
import { useState, useEffect, type FormEvent } from "react";
import Link from "next/link";
import { categories } from "@/lib/categories";
import { api } from "@/lib/client-api";
import type { Listing } from "@/lib/types";

/** Display an explicit search form and cursor-based results from the public catalogue. */
export default function Catalogue({ initialCategory = "" }: { initialCategory?: string }) {
  const [query, setQuery] = useState(""); const [category, setCategory] = useState(initialCategory);
  const [location, setLocation] = useState(""); const [condition, setCondition] = useState("");
  const [min, setMin] = useState(""); const [max, setMax] = useState(""); const [sort, setSort] = useState("newest");
  const [filters, setFilters] = useState(new URLSearchParams({ category: initialCategory }).toString());
  const [cursor, setCursor] = useState<string | null>(null); const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [listings, setListings] = useState<Listing[]>([]); const [busy, setBusy] = useState(true); const [error, setError] = useState("");
  useEffect(() => {
    const controller = new AbortController(); setBusy(true); setError("");
    const params = new URLSearchParams(filters); if (cursor) params.set("cursor", cursor);
    api<{ data: Listing[]; nextCursor: string | null }>("/api/catalogue?" + params, { signal: controller.signal }).then(result => { if (!controller.signal.aborted) { setListings(result.data); setNextCursor(result.nextCursor); } }).catch(e => { if (!controller.signal.aborted) setError(e.message); }).finally(() => { if (!controller.signal.aborted) setBusy(false); });
    return () => controller.abort();
  }, [filters, cursor]);
  /** Freeze the form values into one query and reset paging when new filters are submitted. */
  function search(event: FormEvent) { event.preventDefault(); setCursor(null); setFilters(new URLSearchParams({ q: query, category, location, condition, min: min ? String(Math.round(Number(min) * 100)) : "", max: max ? String(Math.round(Number(max) * 100)) : "", sort }).toString()); }
  return <section id="listings" className="market-section"><h2>Discover listings</h2><form className="feature-form" onSubmit={search}>
    <label>Search<input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products" /></label>
    <div className="row"><label>Category<select value={category} onChange={e => setCategory(e.target.value)}><option value="">All categories</option>{categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}<option value="other">Other</option></select></label>
    <label>Location<input value={location} onChange={e => setLocation(e.target.value)} /></label><label>Condition<select value={condition} onChange={e => setCondition(e.target.value)}><option value="">Any</option>{["new", "like-new", "good", "fair"].map(c => <option key={c}>{c}</option>)}</select></label></div>
    <div className="row"><label>Minimum (EUR)<input type="number" min="0" step="0.01" value={min} onChange={e => setMin(e.target.value)} /></label><label>Maximum (EUR)<input type="number" min="0" step="0.01" value={max} onChange={e => setMax(e.target.value)} /></label><label>Sort<select value={sort} onChange={e => setSort(e.target.value)}><option value="newest">Newest</option><option value="oldest">Oldest</option><option value="price-low">Price low first</option><option value="price-high">Price high first</option></select></label><button>Search</button></div>
  </form>{error && <p className="error" role="alert">{error}</p>}{busy ? <p>Loading listings...</p> : !error && <><div className="feature-grid">{listings.map(listing => <article key={listing.sellerId + listing.id} className="feature-card">{listing.imageKeys?.length ? <img src={"/api/catalogue/" + encodeURIComponent(listing.sellerId) + "/" + encodeURIComponent(listing.id) + "/images/0"} alt={listing.name} loading="lazy" style={{width:"100%",height:180,objectFit:"contain"}} /> : null}<h3><Link href={"/listings/" + encodeURIComponent(listing.sellerId) + "/" + encodeURIComponent(listing.id)}>{listing.name}</Link></h3><p>{new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" }).format(listing.price / 100)}</p><p>{listing.location} ? {listing.condition}</p></article>)}</div>{!listings.length && <p>No matching listings on this page.</p>}<div className="feature-pagination"><button disabled={!cursor} onClick={() => setCursor(null)}>First page</button><button disabled={!nextCursor} onClick={() => setCursor(nextCursor)}>Next page</button></div></>}</section>;
}
