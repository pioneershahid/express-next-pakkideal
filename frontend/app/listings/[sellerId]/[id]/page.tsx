import { backendFetch, getCurrentUser } from "@/lib/backend";
import { notFound } from "next/navigation";
import type { Listing } from "@/lib/types";
import Link from "next/link";
import ListingActions from "@/components/ProductListings/ListingActions";
/** Load the public listing from the backend and use verified identity for optional buyer actions. */
export default async function ListingPage({ params }: { params: Promise<{ sellerId: string; id: string }> }) {
  const { sellerId, id } = await params; const response = await backendFetch("/api/v1/catalogue/" + encodeURIComponent(sellerId) + "/" + encodeURIComponent(id));
  if (response.status === 404) notFound(); if (!response.ok) throw new Error("Unable to load listing");
  const listing: Listing = await response.json(); const user = await getCurrentUser();
  return <main className="market-feature"><h1>{listing.name}</h1><p>{new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" }).format(listing.price / 100)}</p><p>{listing.location} ? {listing.condition}</p><div className="feature-grid">{listing.imageKeys?.map((key,index) => <img key={key} src={"/api/catalogue/" + encodeURIComponent(sellerId) + "/" + encodeURIComponent(id) + "/images/" + index} alt={listing.name + " photo " + (index + 1)} style={{width:"100%",maxHeight:400,objectFit:"contain"}} />)}</div><p>{listing.description}</p><h2>Seller</h2>{listing.sellerPhoto&&<img alt="Seller profile" src={"/api/catalogue/"+encodeURIComponent(sellerId)+"/"+encodeURIComponent(id)+"/seller-photo"} style={{width:80,height:80,borderRadius:"50%",objectFit:"cover"}}/>}<p>{listing.sellerName}</p><h3>Recent reviews</h3>{listing.reviews?.length ? listing.reviews.map((review,index) => <article key={index}><p>{review.rating}/5 ? {review.comment}</p></article>) : <p>No reviews yet.</p>}<ListingActions listing={listing} userId={user?.id} />{listing.category && <p><Link href={"/categories/"+encodeURIComponent(listing.category)}>Explore similar listings in this category</Link></p>}</main>;
}
