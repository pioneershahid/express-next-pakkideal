import Hero from "@/components/HeroSection";
import BrowseCategories from "@/components/BrowseCategories";
import ProductListings from "@/components/ProductListings";

/** Compose the public storefront from the hero, category navigation and listing preview components. */
export default function Home() {
  return (
    <main className="market-home">
      <Hero />
      <BrowseCategories />
      <ProductListings />
    </main>
  );
}
