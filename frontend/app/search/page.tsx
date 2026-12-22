import Link from "next/link";
import Catalogue, { type SearchFilters } from "@/components/ProductListings/Catalogue";
/** Parse App Router search parameters into the initial filter values used by the browser catalogue. */
export default async function SearchPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const filters: SearchFilters = {};
  for (const key of ["q", "category", "location", "condition", "min", "max", "sort"] as const) { if (typeof params[key] === "string") filters[key] = params[key]; }
  return <main className="market-feature search-page"><div className="breadcrumb"><Link href="/">Home</Link><span>/</span><span>Browse listings</span></div><div className="page-heading"><h1>{filters.q ? "Results for " + filters.q : "Browse listings"}</h1><p>Explore local listings and find your next great deal.</p></div><Catalogue key={JSON.stringify(filters)} initialFilters={filters}/></main>;
}

/**
 * SearchPage - Full public catalogue for submitted filters.
 *
 * Input: async searchParams; extracts filters and keys Catalogue by them.
 * RootLayout -> /search?filters -> Catalogue (initialFilters)
 *   `-- GET /api/catalogue -> ListingCard
 */
