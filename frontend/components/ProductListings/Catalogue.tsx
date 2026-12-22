"use client";
//The "use client" directive establishes a client component boundary in the Next.js App Router.

// This does not necessarily mean that the component is exclusively rendered in the browser. Next.js can generate initial HTML on the server and then hydrate the component in the browser to enable interactivity.

// Hydration is the process through which React connects client-side functionality to the initially rendered HTML.

import { useState, useEffect, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Search, SlidersHorizontal, ShoppingBag, X } from "lucide-react";
import { categories } from "@/lib/categories";
import { api } from "@/lib/client-api";
import type { Listing } from "@/lib/types";
import ListingCard from "./ListingCard";

//2. Defining the search filter type. The question mark means the property is optional.
export type SearchFilters = { q?: string; category?: string; location?: string; condition?: string; min?: string; max?: string; sort?: string };
// 3. Default filter values
const emptyFilters = { q: "", category: "", location: "", condition: "", min: "", max: "", sort: "newest" };

/** This function converts the frontend search filters into the format expected by the catalogue API. */
function apiQuery(filters: SearchFilters, cursor: string | null) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) if (value) params.set(key, key === "min" || key === "max" ? String(Math.round(Number(value) * 100)) : value);
  if (cursor) params.set("cursor", cursor);
  return params;
}

// 5. Component props and default parameters
/** The URL is the source of truth for submitted filters; each result page keeps its own cursor history. */
export default function Catalogue({ initialCategory = "", initialFilters = {}, preview = false }: { initialCategory?: string; initialFilters?: SearchFilters; preview?: boolean }) {
  const router = useRouter();
  //values: Current form input
  // useState(). This is one of the most important React concepts to understand. State is information that a component remembers between renders. When state is updated using its setter function, React schedules a new render.
  const [values, setValues] = useState({ ...emptyFilters, category: initialCategory, ...initialFilters });
  const [cursors, setCursors] = useState<(string | null)[]>([null]); //	Pagination history
  const [nextCursor, setNextCursor] = useState<string | null>(null); //Next-page token
  const [listings, setListings] = useState<Listing[]>([]); //	Retrieved listings
  const [busy, setBusy] = useState(true); const [error, setError] = useState(""); //	Loading status
  const [retry, setRetry] = useState(0); const [mobileFilters, setMobileFilters] = useState(false); //	Request retry trigger
  const query = apiQuery({ ...emptyFilters, category: initialCategory, ...initialFilters }, cursors[cursors.length - 1]).toString();
  //mobileFilters (boolean) Filter panel visibility

  // What is a side effect? A side effect is an operation that interacts with something outside React's normal rendering calculation.
  // Examples include API requests, timers, browser storage, subscriptions and external services.
  // React provides useEffect() to synchronise components with external systems.

  useEffect(() => {
    const controller = new AbortController(); setBusy(true); setError("");
    api<{ data: Listing[]; nextCursor: string | null }>("/api/catalogue?" + query, { signal: controller.signal }).then(result => { if (!controller.signal.aborted) { setListings(result.data); setNextCursor(result.nextCursor); } }).catch(e => { if (!controller.signal.aborted) setError(e.message); }).finally(() => { if (!controller.signal.aborted) setBusy(false); });
    return () => controller.abort();
  }, [query, retry]);
  
  /** Push submitted filters to a shareable search URL. The server page remounts this component when filters change. */
  function search(event: FormEvent) {
    event.preventDefault(); const params = new URLSearchParams();
    for (const [key, value] of Object.entries(values)) if (value && !(key === "sort" && value === "newest")) params.set(key, value);
    setCursors([null]); setMobileFilters(false); router.push("/search" + (params.size ? "?" + params : ""));
  }
  function field(key: keyof typeof emptyFilters, value: string) { setValues(old => ({ ...old, [key]: value })); }
  const visible = preview ? listings.slice(0, 8) : listings;
  return <section id="listings" className={preview ? "market-section" : "catalogue-section"}>
    {preview ? <div className="section-heading"><div><h2>Fresh on PakkiDeal</h2><p>Discover the latest listings from our community.</p></div><Link href="/search" className="market-text-link">View all listings <ArrowRight size={18}/></Link></div> : null}
    <div className={preview ? "" : "catalogue-layout"}>
      {!preview && <><button className="filter-toggle secondary-button" onClick={() => setMobileFilters(!mobileFilters)} aria-expanded={mobileFilters}><SlidersHorizontal size={18}/> Filters</button><aside className={"filter-panel " + (mobileFilters ? "filters-open" : "")}><div className="flex items-center justify-between mb-5"><h2 className="text-lg font-bold flex items-center gap-2"><SlidersHorizontal size={19}/> Filters</h2><Link href="/search" className="market-text-link text-sm">Clear</Link></div><form className="feature-form" onSubmit={search}>
        <label>Keywords<input value={values.q} onChange={e => field("q", e.target.value)} placeholder="Search products"/></label>
        <label>Category<select value={values.category} onChange={e => field("category", e.target.value)}><option value="">All categories</option>{categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}<option value="other">Other</option></select></label>
        <label>Location<input value={values.location} onChange={e => field("location", e.target.value)} placeholder="Town or county"/></label>
        <label>Condition<select value={values.condition} onChange={e => field("condition", e.target.value)}><option value="">Any condition</option>{["new", "like-new", "good", "fair"].map(c => <option key={c} value={c}>{c.replace("-", " ")}</option>)}</select></label>
        <fieldset><legend>Price (EUR)</legend><div className="grid grid-cols-2 gap-3"><label className="text-xs">From<input type="number" min="0" step="0.01" value={values.min} onChange={e => field("min",e.target.value)} placeholder="Min"/></label><label className="text-xs">To<input type="number" min="0" step="0.01" value={values.max} onChange={e => field("max",e.target.value)} placeholder="Max"/></label></div></fieldset>
        <label>Sort by<select value={values.sort} onChange={e => field("sort",e.target.value)}><option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select></label><button type="submit"><Search size={17}/> Apply filters</button>
      </form></aside></>}
      <div className="min-w-0">{!preview && <div className="results-heading"><div>{busy ? "Searching..." : error ? "Search unavailable" : visible.length + (visible.length === 1 ? " listing on this page" : " listings on this page")}</div>{Object.entries(initialFilters).filter(([key,value]) => value && key !== "sort").map(([key,value]) => <span className="filter-chip" key={key}>{value}<Link aria-label={"Remove " + key} href={"/search?"+new URLSearchParams(Object.entries(initialFilters).filter(([candidate,v])=>candidate!==key&&v) as [string,string][])}><X size={14}/></Link></span>)}</div>}
      {error && <div className="error" role="alert">{error} <button type="button" onClick={() => setRetry(n => n+1)}>Retry</button></div>}
      {busy ? <div className="listing-grid" aria-label="Loading listings" aria-busy="true">{Array.from({length: 4},(_,i)=><div className="listing-skeleton" key={i}><div/><span/><span/></div>)}</div> : !error && <>{visible.length ? <div className="listing-grid">{visible.map(listing => <ListingCard key={listing.sellerId + listing.id} listing={listing}/>)}</div> : <div className="market-empty empty-state"><ShoppingBag size={36}/><h3>{preview ? "Ready for your first great find?" : "No matching listings on this page"}</h3><p>{preview ? "New listings will appear here as sellers publish their products." : nextCursor ? "There may be matching listings on the next page." : "Try changing your search or clearing the filters."}</p><Link className="market-action" href={preview ? "/products/new" : "/search"}>{preview ? "Place a listing" : "Clear filters"} <ArrowRight size={17}/></Link></div>}
      {!preview && <div className="feature-pagination"><button className="secondary-button" disabled={cursors.length===1} onClick={()=>setCursors(old=>old.slice(0,-1))}><ArrowLeft size={17}/> Previous</button><span>Page {cursors.length}</span><button className="secondary-button" disabled={!nextCursor} onClick={()=>nextCursor && setCursors(old=>[...old,nextCursor])}>Next <ArrowRight size={17}/></button></div>}</>}
      </div>
    </div>
  </section>;
}

/**
 * Catalogue - Public search, filters and cursor pagination.
 *
 * Props: initialCategory, initialFilters, preview (up to 8 cards).
 * Draft filters become applied URL filters on submit; prices convert EUR to cents.
 * Security: backend validates filters and public visibility.
 * / -> ProductListings -> Catalogue (preview)
 * /search or /categories/[id] -> Catalogue (keyed filters)
 *   |-- GET /api/catalogue -> { data, nextCursor }
 *   |-- ListingCard (listing) -> /listings/[sellerId]/[id]
 *   `-- links -> /search, /products/new
 */
