import Link from "next/link";
import { ArrowUpRight, ImageOff, MapPin } from "lucide-react";
import type { Listing } from "@/lib/types";

/** Render the public listing projection only, using the authorized photo URL for the lead image. */
export default function ListingCard({ listing }: { listing: Listing }) {
  const path = "/listings/" + encodeURIComponent(listing.sellerId) + "/" + encodeURIComponent(listing.id);
  const photo = "/api/catalogue/" + encodeURIComponent(listing.sellerId) + "/" + encodeURIComponent(listing.id) + "/images/0";
  return <Link href={path} className="listing-card group"><div className="listing-photo">{listing.imageKeys?.length ? <img src={photo} alt={listing.name} loading="lazy"/> : <div className="photo-placeholder"><ImageOff size={31}/><span>No photo</span></div>}<span className="listing-condition">{(listing.condition ?? "Used").replace("-", " ")}</span></div><div className="listing-info"><div className="listing-price">{new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" }).format(listing.price / 100)}</div><h3>{listing.name}</h3><div className="listing-meta"><span><MapPin size={15}/>{listing.location || "Location not specified"}</span><ArrowUpRight size={17}/></div></div></Link>;
}

// Catalogue is responsible for retrieving listings. ListingCard is responsible for presenting an individual listing.
// This is a useful example of the distinction between data management components and presentation components.
// The component receives a Listing object from its parent.


/**
 * LISTING CARD — PUBLIC PRODUCT PRESENTATION
 *
 * Purpose:
 * Render an individual public marketplace listing using
 * the data supplied by the parent Catalogue component.
 *
 * PROGRAMMING CONCEPTS
 *
 * 1. Typed Object Props (TypeScript / React)
 *    Receive a Listing object from the parent component.
 *    Code:
 *      function ListingCard({ listing }: { listing: Listing })
 *
 * 2. Presentation Component (React Architecture)
 *    Render supplied data without owning API retrieval state.
 *    Parent usage:
 *      <ListingCard listing={listing} />
 *
 * 3. Dynamic URL Construction (JavaScript)
 *    Construct listing detail and image resource URLs.
 *    Code:
 *      "/listings/" + encodeURIComponent(listing.sellerId)
 *        + "/" + encodeURIComponent(listing.id)
 *
 * 4. URL Component Encoding (Web)
 *    Encode identifiers before inserting them into URL paths.
 *    Code:
 *      encodeURIComponent(listing.sellerId)
 *      encodeURIComponent(listing.id)
 *
 * 5. Composite Resource Identification (Architecture)
 *    Identify a public listing using seller and product IDs.
 *    Code:
 *      /listings/<sellerId>/<productId>
 *
 * 6. Public Image Endpoint (Client-Server Architecture)
 *    Retrieve the lead photograph through the catalogue API.
 *    Code:
 *      "/api/catalogue/" + ... + "/images/0"
 *
 * 7. Optional Chaining (JavaScript)
 *    Safely access the length of an optional image collection.
 *    Code: listing.imageKeys?.length
 *
 * 8. Conditional Rendering (React)
 *    Display a photograph or a fallback placeholder.
 *    Code:
 *      listing.imageKeys?.length ? <img ... /> : <div>...</div>
 *
 * 9. Nullish Coalescing (JavaScript)
 *    Provide a fallback for null or undefined conditions.
 *    Code: listing.condition ?? "Used"
 *
 * 10. String Replacement (JavaScript)
 *     Convert a hyphenated condition into readable text.
 *     Code: .replace("-", " ")
 *
 * 11. Currency Conversion (Data Transformation)
 *     Convert integer cents into euros for display.
 *     Code: listing.price / 100
 *
 * 12. Internationalisation (JavaScript Intl API)
 *     Format prices using Irish locale and EUR currency.
 *     Code:
 *       new Intl.NumberFormat("en-IE", {
 *         style: "currency",
 *         currency: "EUR"
 *       }).format(listing.price / 100)
 *
 * 13. Logical OR Fallback (JavaScript)
 *     Provide readable text when location is missing or empty.
 *     Code:
 *       listing.location || "Location not specified"
 *
 * 14. Lazy Loading (Web Performance)
 *     Allow the browser to defer loading offscreen images.
 *     Code: loading="lazy"
 *
 * 15. Unidirectional Data Flow (React)
 *     Receive listing data from Catalogue through props.
 *     Code: listing={listing}
 *
 * Data Flow:
 *    Catalogue API response
 *      -> Catalogue listings state
 *      -> ListingCard props
 *      -> Construct detail and image URLs
 *      -> Format price and condition
 *      -> Render public listing
 *
 * Security Boundary:
 * URL encoding is not authorisation. The backend must
 * enforce public listing visibility and image access rules.
 */
