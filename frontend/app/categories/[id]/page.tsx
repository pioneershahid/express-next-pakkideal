import { notFound } from "next/navigation";
import Link from "next/link";
import Catalogue from "@/components/ProductListings/Catalogue";
import { categories } from "@/lib/categories";
/** Resolve a known category and render the same searchable catalogue with its filter applied. */
export default async function CategoryPage({ params }: { params: Promise<{id:string}> }) {
  const {id}=await params; const category=categories.find(item=>item.id===id); if(!category)notFound();
  return <main className="market-feature search-page"><div className="breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/search">Browse</Link><span>/</span><span>{category.name}</span></div><div className="page-heading"><h1>{category.name}</h1><p>Discover available {category.name.toLowerCase()} from local sellers.</p></div><Catalogue key={id} initialCategory={id} initialFilters={{category:id}}/></main>;
}

/**
 * CategoryPage - Public catalogue for a selected category.
 *
 * Input: async id param; looks up category and passes keyed initial filters.
 * RootLayout -> /categories/[id] -> Catalogue (initialCategory, initialFilters)
 *   `-- GET /api/catalogue -> ListingCard
 */
