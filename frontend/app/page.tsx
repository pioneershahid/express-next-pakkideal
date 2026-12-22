import Hero from "@/components/HeroSection";
import BrowseCategories from "@/components/BrowseCategories";
import ProductListings from "@/components/ProductListings";

export default function Home() {
  return (
    <main className="market-home">
      <Hero />
      <BrowseCategories />
      <ProductListings />
    </main>
  );
}

/**
 * Home - Public marketplace storefront.
 *
 * No props; composes the three homepage sections.
 * RootLayout -> Home (/)
 *   |-- Hero -> /search
 *   |-- BrowseCategories -> /categories/[id]
 *   `-- ProductListings -> Catalogue -> GET /api/catalogue
 */
