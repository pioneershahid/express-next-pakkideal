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
 * CATALOGUE — PUBLIC SEARCH, FILTERING AND PAGINATION
 *
 * Purpose:
 * Retrieve public marketplace listings, manage search filters,
 * support cursor-based pagination and render listing results.
 * Supports both homepage preview and full catalogue modes.
 *
 * PROGRAMMING CONCEPTS
 *
 * 1. Client Component Boundary (Next.js)
 *    Enable client-side hooks, navigation and event handling.
 *    Code: "use client";
 *
 * 2. Type Aliases and Optional Properties (TypeScript)
 *    Describe the supported search filter structure.
 *    Code: type SearchFilters = { q?: string; ... };
 *
 * 3. Union Types (TypeScript)
 *    Allow cursor values to contain a string or null.
 *    Code: cursor: string | null
 *
 * 4. Typed Props and Default Parameters (TypeScript)
 *    Configure the component using optional incoming values.
 *    Code:
 *      { initialCategory = "",
 *        initialFilters = {},
 *        preview = false }
 *
 * 5. Object Destructuring (JavaScript)
 *    Extract incoming properties into local variables.
 *    Code:
 *      function Catalogue({ initialCategory, ... })
 *
 * 6. React State (React)
 *    Remember component data between renders.
 *    Code:
 *      const [busy, setBusy] = useState(true);
 *      const [listings, setListings] = useState<Listing[]>([]);
 *
 * 7. Array Destructuring (JavaScript)
 *    Extract the current state and its setter function.
 *    Code: const [error, setError] = useState("");
 *
 * 8. Generics (TypeScript)
 *    Specify the expected state and API response types.
 *    Code:
 *      useState<Listing[]>([])
 *      api<{ data: Listing[]; nextCursor: string | null }>(...)
 *
 * 9. Object Spread and Property Precedence (JavaScript)
 *    Merge default, category-specific and submitted filters.
 *    Later properties overwrite earlier properties.
 *    Code:
 *      { ...emptyFilters,
 *        category: initialCategory,
 *        ...initialFilters }
 *
 * 10. Draft vs Applied State (Architecture)
 *     Keep editable form values separate from applied filters.
 *     Code:
 *       const [values, setValues] = useState(...);
 *       const query = apiQuery({ ...initialFilters, ... }, ...);
 *
 *     Typing changes draft state. Submitting navigates to
 *     a URL representing the applied search filters.
 *
 * 11. Helper Functions (JavaScript)
 *     Separate API query construction from UI rendering.
 *     Code: function apiQuery(filters, cursor) { ... }
 *
 * 12. URLSearchParams (Web API)
 *     Construct and encode URL query parameters.
 *     Code:
 *       const params = new URLSearchParams();
 *       params.set(key, value);
 *       params.toString();
 *
 * 13. Object.entries() (JavaScript)
 *     Convert object properties into key-value pairs.
 *     Code: Object.entries(filters)
 *
 * 14. Iteration and Destructuring (JavaScript)
 *     Process each filter name and value.
 *     Code:
 *       for (const [key, value] of Object.entries(filters))
 *
 * 15. Truthy and Falsy Values (JavaScript)
 *     Omit empty filter values.
 *     Code: if (value)
 *
 * 16. Logical and Ternary Operators (JavaScript)
 *     Select price conversion only for min/max filters.
 *     Code:
 *       key === "min" || key === "max"
 *         ? String(Math.round(Number(value) * 100))
 *         : value
 *
 * 17. Type Conversion and Integer Currency (JavaScript)
 *     Convert human-readable euro strings into integer cents.
 *     Code: String(Math.round(Number(value) * 100))
 *     Example: "49.99" -> "4999"
 *
 * 18. Side Effects (React)
 *     Synchronise the component with the catalogue API.
 *     Code: useEffect(() => { ... }, [query, retry]);
 *
 * 19. Effect Dependencies (React)
 *     Fetch after mounting and when query or retry changes.
 *     Code: [query, retry]
 *
 * 20. Asynchronous Programming and Promises (JavaScript)
 *     Retrieve data without blocking normal browser activity.
 *     Code:
 *       api(...)
 *         .then(result => { ... })
 *         .catch(e => { ... })
 *         .finally(() => { ... });
 *
 * 21. API Communication (Client-Server Architecture)
 *     Request public listings and a continuation cursor.
 *     Code: api("/api/catalogue?" + query, ...)
 *
 * 22. Request Cancellation (Web API)
 *     Cancel obsolete requests when the effect is cleaned up.
 *     Code:
 *       const controller = new AbortController();
 *       { signal: controller.signal }
 *       return () => controller.abort();
 *
 * 23. Stale Response Protection (Asynchronous Programming)
 *     Prevent cancelled requests from updating current state.
 *     Code: if (!controller.signal.aborted)
 *
 * 24. Effect Cleanup (React)
 *     Release resources before rerunning the effect
 *     or unmounting the component.
 *     Code: return () => controller.abort();
 *
 * 25. Controlled Inputs (React)
 *     Use React state as the source of form input values.
 *     Code:
 *       value={values.q}
 *       onChange={e => field("q", e.target.value)}
 *
 * 26. keyof and typeof (TypeScript)
 *     Restrict the field argument to known filter names.
 *     Code:
 *       function field(key: keyof typeof emptyFilters,
 *                      value: string)
 *
 * 27. Functional State Updates (React)
 *     Calculate the next state from the previous state.
 *     Code: setValues(old => ({ ...old, [key]: value }));
 *
 * 28. Computed Property Names (JavaScript)
 *     Update a dynamically selected object property.
 *     Code: [key]: value
 *
 * 29. Immutability (React)
 *     Create new objects and arrays rather than mutating state.
 *     Code:
 *       { ...old, [key]: value }
 *       [...old, nextCursor]
 *       old.slice(0, -1)
 *
 * 30. Form Events (React / Web)
 *     Intercept form submission to construct a search URL.
 *     Code:
 *       function search(event: FormEvent)
 *       event.preventDefault();
 *
 * 31. Programmatic Navigation (Next.js)
 *     Navigate to the submitted search URL.
 *     Code:
 *       router.push("/search" +
 *         (params.size ? "?" + params : ""));
 *
 * 32. URL as Applied Search State (Architecture)
 *     Represent submitted filters in a shareable URL.
 *     Code:
 *       params.set(key, value);
 *       router.push(...)
 *
 *     The route is expected to supply updated initialFilters
 *     and remount this component when appropriate.
 *
 * 33. Cursor-Based Pagination (API Design)
 *     Use backend continuation tokens instead of page numbers.
 *     Code:
 *       useState<(string | null)[]>([null])
 *       cursors[cursors.length - 1]
 *       setNextCursor(result.nextCursor)
 *
 * 34. Pagination History (Data Structures)
 *     Append a cursor for Next and remove it for Previous.
 *     Code:
 *       setCursors(old => [...old, nextCursor])
 *       setCursors(old => old.slice(0, -1))
 *
 * 35. Derived State (React)
 *     Calculate display values from existing state and props.
 *     Code:
 *       const visible = preview
 *         ? listings.slice(0, 8)
 *         : listings;
 *       Page {cursors.length}
 *
 * 36. Conditional Rendering (React)
 *     Render different content depending on application state.
 *     Code:
 *       preview ? ... : null
 *       !preview && ...
 *       busy ? ... : ...
 *       error && ...
 *
 * 37. React Fragments (React)
 *     Group multiple elements without an extra HTML wrapper.
 *     Code: <>...</>
 *
 * 38. Loading, Error, Empty and Success States (UI Design)
 *     Provide appropriate feedback for each request outcome.
 *     Code:
 *       setBusy(true)
 *       setError(e.message)
 *       visible.length ? ... : ...
 *       setBusy(false)
 *
 * 39. Array.from() (JavaScript)
 *     Generate a fixed number of loading placeholders.
 *     Code:
 *       Array.from({ length: 4 }, (_, i) => ...)
 *
 * 40. Retry Trigger (React)
 *     Change a dependency to repeat a failed request.
 *     Code:
 *       setRetry(n => n + 1)
 *       useEffect(..., [query, retry])
 *
 * 41. Method Chaining (JavaScript)
 *     Transform and filter collections through consecutive calls.
 *     Code:
 *       Object.entries(initialFilters)
 *         .filter(([key, value]) => value && key !== "sort")
 *         .map(([key, value]) => ...)
 *
 * 42. Array.filter() (JavaScript)
 *     Select matching elements without mutating the source.
 *     Code:
 *       .filter(([candidate, v]) => candidate !== key && v)
 *
 * 43. Type Assertions (TypeScript)
 *     Describe the expected tuple array to the compiler.
 *     Code: as [string, string][]
 *     This does not perform runtime validation.
 *
 * 44. Unidirectional Data Flow (React)
 *     Pass retrieved listing data to presentation components.
 *     Code:
 *       visible.map(listing =>
 *         <ListingCard
 *           key={listing.sellerId + listing.id}
 *           listing={listing}
 *         />
 *       )
 *
 * 45. UI State and Event Handling (React)
 *     Manage filter visibility and navigation availability.
 *     Code:
 *       setMobileFilters(!mobileFilters)
 *       disabled={cursors.length === 1}
 *       disabled={!nextCursor}
 *
 * 46. Accessibility (Web)
 *     Communicate loading, expanded and error states.
 *     Code:
 *       aria-busy="true"
 *       aria-expanded={mobileFilters}
 *       role="alert"
 *
 * EXECUTION FLOW
 *
 *    Receive initial filters and preview configuration
 *      -> Initialise local state
 *      -> Construct API query from applied filters
 *      -> Run useEffect
 *      -> Request catalogue data
 *      -> Store listings and next cursor
 *      -> Derive visible listings
 *      -> Render ListingCard components
 *
 * SEARCH FLOW
 *
 *    User edits controlled inputs
 *      -> field() updates draft values
 *      -> User submits search form
 *      -> Prevent default submission
 *      -> Construct human-readable search URL
 *      -> Reset cursor history
 *      -> Navigate using router.push()
 *      -> Route supplies new applied filters
 *      -> Retrieve matching listings
 *
 * API CONTRACT
 *
 *    GET /api/catalogue
 *
 *    Expected response:
 *      {
 *        data: Listing[],
 *        nextCursor: string | null
 *      }
 *
 *    Browser price filters use euros.
 *    Backend price filters use integer cents.
 *
 * MAINTENANCE NOTES
 *
 * - Verify the search route remounts Catalogue when filters change.
 * - Ensure the API helper forwards AbortSignal.
 * - Validate filter values and price ranges on the backend.
 * - Use stable, collision-free listing keys.
 * - Preview limits displayed results, not the API request size.
 * - Treat cursor tokens as opaque backend continuation values.
 */
