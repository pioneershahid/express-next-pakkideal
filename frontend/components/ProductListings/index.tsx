import Catalogue from "./Catalogue";

/** Show the newest published products on the storefront. */

export default function ProductListings() { return <Catalogue preview/>; }


/**
 * PRODUCT LISTINGS — HOMEPAGE ENTRY POINT
 *
 * Purpose:
 * Display a preview of the public marketplace catalogue
 * on the homepage by reusing the Catalogue component.
 *
 * PROGRAMMING CONCEPTS
 *
 * 1. Wrapper Component (React)
 *    component configuration through props (Instead of building a completely separate component for the homepage, you reuse the Catalogue component in a different mode).
 *  
 * Configuration	Behaviour
 * <Catalogue preview />	Homepage preview
 * <Catalogue />	Full catalogue
 * "<Catalogue initialCategory=""bikes"" />"	Catalogue with an initial category
 * "<Catalogue initialFilters={{ q: ""camera"" }} />"	Catalogue with an initial search query
 *
 * 2. Boolean Props (React / JSX)
 *    Pass true to the Catalogue preview property.
 *
 *    Code reference:
 *      <Catalogue preview /> is equivalent to <Catalogue preview={true} />
 *
 *
 * 3. Component Configuration (React)
 *    Change component behaviour through props instead
 *    of duplicating its implementation.
 *
 *    Code reference:
 *      <Catalogue preview />
 *
 *    Catalogue implementation:
 *      const visible = preview ? listings.slice(0, 8) : listings;
 *
 * 4. Abstraction (Software Engineering)
 *    Hide catalogue retrieval, filtering and pagination
 *    details behind a simple homepage component.
 *
 *    Homepage usage:
 *      <ProductListings />
 *
 * 5. Component Reuse / DRY (Architecture)
 *    Reuse Catalogue for both the homepage preview
 *    and full catalogue experience.
 *
 * Execution Flow:
 *    Home
 *      -> ProductListings
 *      -> Catalogue with preview=true
 *      -> Fetch public listings
 *      -> Display up to eight listings
 *
 */


// # Page and component flow

// ## Public catalogue

// - **Home**: `page.tsx`
//   - **ProductListings**: `index.tsx` (renders `Catalogue` with preview enabled)
//     - **Catalogue**: `Catalogue.tsx` (state, filters, API requests, pagination)
//       - API: `GET /api/catalogue`
//       - **ListingCard**: Listing 1
//       - **ListingCard**: Listing 2
//       - **ListingCard**: Listing 3

// - **Listing detail route**: `/listings/[sellerId]/[productId]`
//   - **ListingGallery**: photo navigation
//   - **ListingActions**: buyer interactions

// ## Private seller management

// - **ProductBoard**: `ProductBoard.tsx` (retrieves the seller's own products)
//   - API: `GET /api/products?page=1&limit=20`
//   - **ProductCard**: owned product 1
//   - **ProductCard**: owned product 2

// - **Product management route**: `/products/[productId]`