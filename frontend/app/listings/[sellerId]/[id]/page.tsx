import { backendFetch, getCurrentUser } from "@/lib/backend";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarDays, MapPin, Tag, UserRound, Star } from "lucide-react";
import type { Listing } from "@/lib/types";
import Link from "next/link";
import ListingActions from "@/components/ProductListings/ListingActions";
import ListingGallery from "@/components/ProductListings/ListingGallery";
import { categories } from "@/lib/categories";

/** Fetch a published listing on the server, then render the image gallery and session-aware interaction panel. */
export default async function ListingPage({ params }: { params: Promise<{ sellerId: string; id: string }> }) {
  const { sellerId, id } = await params;
  const response = await backendFetch("/api/v1/catalogue/" + encodeURIComponent(sellerId) + "/" + encodeURIComponent(id));
  if (response.status === 404) notFound(); if (!response.ok) throw new Error("Unable to load listing");
  const listing: Listing = await response.json();
  const user = await getCurrentUser().catch(()=>null);
  const category = categories.find(item=>item.id===listing.category)?.name ?? "Other";
  const amount = new Intl.NumberFormat("en-IE", { style:"currency", currency:"EUR" }).format(listing.price / 100);
  const reviews = listing.reviews ?? [];
  const average = reviews.length ? reviews.reduce((sum,review)=>sum+review.rating,0)/reviews.length : 0;
  return <main className="market-feature"><div className="breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/search">Browse listings</Link><span>/</span><Link href={"/search?category="+encodeURIComponent(listing.category??"other")}>{category}</Link><span>/</span><span>{listing.name}</span></div>
    <div className="listing-detail-layout"><div className="min-w-0"><ListingGallery sellerId={sellerId} id={id} name={listing.name} count={listing.imageKeys?.length??0}/><section className="feature-card listing-description"><h2>About this listing</h2><p className="feature-description">{listing.description || "No description provided."}</p><dl className="listing-specs"><div><dt>Category</dt><dd>{category}</dd></div><div><dt>Condition</dt><dd className="capitalize">{(listing.condition??"Not specified").replace("-"," ")}</dd></div><div><dt>Location</dt><dd>{listing.location??"Not specified"}</dd></div></dl></section><section className="feature-card listing-description"><h2>Seller reviews</h2>{reviews.length ? <><div className="review-summary"><Star size={20} fill="currentColor"/>{average.toFixed(1)} <span>({reviews.length} recent reviews)</span></div>{reviews.map((review,index)=><article key={index} className="review-item"><div className="flex items-center gap-2 font-semibold"><Star size={15} fill="currentColor"/>{review.rating}/5 <span className="muted text-xs">{new Date(review.createdAt).toLocaleDateString("en-IE")}</span></div><p>{review.comment}</p></article>)}</> : <p className="muted">This seller has no reviews yet.</p>}</section></div>
    <aside className="listing-sidebar"><div className="feature-card listing-purchase"><span className="status-pill available">Available</span><h1>{listing.name}</h1><p className="detail-price">{amount}</p><div className="detail-meta"><span><MapPin size={17}/>{listing.location??"Location not specified"}</span><span><Tag size={17}/>{category}</span><span><CalendarDays size={17}/>{new Date(listing.createdAt).toLocaleDateString("en-IE")}</span></div><div className="seller-summary">{listing.sellerPhoto ? <img alt="Seller profile" src={"/api/catalogue/"+encodeURIComponent(sellerId)+"/"+encodeURIComponent(id)+"/seller-photo"}/> : <span className="seller-avatar"><UserRound size={25}/></span>}<div><div className="text-xs muted">Listed by</div><strong>{listing.sellerName??"PakkiDeal seller"}</strong>{reviews.length>0&&<div className="text-xs muted">{average.toFixed(1)} / 5 from recent reviews</div>}</div></div><ListingActions listing={listing} userId={user?.id}/></div><div className="feature-card"><h3>Explore more</h3><Link className="market-text-link" href={"/search?category="+encodeURIComponent(listing.category??"other")}>Similar listings <ArrowRight size={17}/></Link></div></aside></div>
  </main>;
}

/**
 * ListingPage - Public listing details, seller reviews and buyer actions.
 *
 * Inputs: async sellerId and id; resolves listing and optional user.
 * Security: backend enforces public listing visibility and action permissions.
 * /listings/[sellerId]/[id] -> GET /api/v1/catalogue/[sellerId]/[id]
 *   |-- ListingGallery (sellerId, id, name, count)
 *   |-- ListingActions (listing, userId)
 *   `-- links -> /search and category-filtered search
 */
