import Link from "next/link";
import { ArrowUpRight, ImageOff, MapPin } from "lucide-react";
import type { Listing } from "@/lib/types";

/** Render the public listing projection only, using the authorized photo URL for the lead image. */
export default function ListingCard({ listing }: { listing: Listing }) {
  const path = "/listings/" + encodeURIComponent(listing.sellerId) + "/" + encodeURIComponent(listing.id);
  const photo = "/api/catalogue/" + encodeURIComponent(listing.sellerId) + "/" + encodeURIComponent(listing.id) + "/images/0";
  return <Link href={path} className="listing-card group"><div className="listing-photo">{listing.imageKeys?.length ? <img src={photo} alt={listing.name} loading="lazy"/> : <div className="photo-placeholder"><ImageOff size={31}/><span>No photo</span></div>}<span className="listing-condition">{(listing.condition ?? "Used").replace("-", " ")}</span></div><div className="listing-info"><div className="listing-price">{new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" }).format(listing.price / 100)}</div><h3>{listing.name}</h3><div className="listing-meta"><span><MapPin size={15}/>{listing.location || "Location not specified"}</span><ArrowUpRight size={17}/></div></div></Link>;
}

/**
 * ListingCard - Display one public marketplace listing.
 *
 * Prop: listing; shows photo or placeholder, condition, EUR price and location.
 * Security: backend enforces listing visibility and image access.
 * Catalogue -> ListingCard (listing)
 *   |-- image GET /api/catalogue/[sellerId]/[id]/images/0
 *   `-- link -> /listings/[sellerId]/[id]
 */
