import { backendFetch, getCurrentUser } from "@/lib/backend";
import { notFound } from "next/navigation";
import type { Listing } from "@/lib/types";
import ListingActions from "@/components/ProductListings/ListingActions";
/** Load the public listing from the backend and use verified identity for optional buyer actions. */
export default async function ListingPage({ params }: { params: Promise<{ sellerId: string; id: string }> }) {
  const { sellerId, id } = await params; const response = await backendFetch("/api/v1/catalogue/" + encodeURIComponent(sellerId) + "/" + encodeURIComponent(id));
  if (response.status === 404) notFound(); if (!response.ok) throw new Error("Unable to load listing");
  const listing: Listing = await response.json(); const user = await getCurrentUser();
  return <main className="market-feature"><h1>{listing.name}</h1><p>{new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" }).format(listing.price / 100)}</p><p>{listing.location} ? {listing.condition}</p><p>{listing.description}</p><ListingActions listing={listing} userId={user?.id} /></main>;
}
