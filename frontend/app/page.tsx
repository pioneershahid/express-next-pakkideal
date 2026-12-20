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
