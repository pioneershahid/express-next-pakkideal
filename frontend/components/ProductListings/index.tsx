import Catalogue from "./Catalogue";

/** Show the newest published products on the storefront. */

export default function ProductListings() { return <Catalogue preview/>; }

/**
 * ProductListings - Homepage preview of the public catalogue.
 *
 * No props; reuses Catalogue with preview enabled, displaying up to eight listings.
 * Home (/) -> ProductListings -> Catalogue (preview=true)
 *   |-- GET /api/catalogue
 *   `-- ListingCard (listing) -> /listings/[sellerId]/[id]
 */
