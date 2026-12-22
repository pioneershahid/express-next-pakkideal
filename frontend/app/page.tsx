import Hero from "@/components/HeroSection";
import BrowseCategories from "@/components/BrowseCategories";
import ProductListings from "@/components/ProductListings";

/**
 * HOME PAGE — PUBLIC MARKETPLACE STOREFRONT
 *
 * Purpose:
 * Serves as the main entry point for the public marketplace.
 * Composes smaller, reusable components into a complete homepage.
 *
 * Responsibilities:
 * - Display the Hero section.
 * - Display category navigation.
 * - Display product listing previews.
 * - Define the structure and order of the homepage content.
 *
 * Programming Concepts:
 *
 * 1. ES Module Imports
 *    Import reusable components from separate files.
 *
 * 2. Path Aliases (@/)
 *    Simplify file imports and avoid long relative paths.
 *
 * 3. React Functional Components
 *    Define a JavaScript function that returns UI elements.
 *
 * 4. Default Export
 *    Make the Home component the primary export of this file.
 *
 * 5. JSX (JavaScript XML)
 *    Write HTML-like structures within JavaScript or TypeScript.
 *
 * 6. Component Composition
 *    Combine smaller, independent components to build a larger UI.
 *
 * 7. Parent-Child Component Relationship
 *    Home is the parent component, while Hero, BrowseCategories
 *    and ProductListings are its child components.
 *
 * 8. Semantic HTML
 *    Use the <main> element to identify the primary page content,
 *    improving accessibility and document structure.
 *
 * 9. CSS Class Assignment
 *    Use className to associate JSX elements with CSS styles.
 *
 * 10. Separation of Concerns
 *     Keep the homepage structure separate from individual
 *     component implementations and business logic.
 *
 * Architecture:
 *    Home
 *    └── main (market-home)
 *        ├── Hero
 *        ├── BrowseCategories
 *        └── ProductListings
 *
 * Design Principle:
 * Keep this page lightweight, readable and maintainable.
 * Delegate individual section responsibilities to their
 * respective components.
 */
export default function Home() {
  return (
    <main className="market-home">
      <Hero />
      <BrowseCategories />
      <ProductListings />
    </main>
  );
}
