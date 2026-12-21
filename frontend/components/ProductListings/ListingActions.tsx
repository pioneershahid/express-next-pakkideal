"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { api } from "@/lib/client-api";
import type { Listing } from "@/lib/types";
/** Offer and wishlist controls call protected same-origin endpoints using the existing session. */
export default function ListingActions({ listing, userId }: { listing: Listing; userId?: string }) {
  const [amount, setAmount] = useState(String(listing.price / 100)); const [feedback, setFeedback] = useState(""); const [busy, setBusy] = useState(false);
  if (!userId) return <p><Link href="/profile">Sign in to contact the seller, save or make an offer</Link></p>;
  if (userId === listing.sellerId) return <Link href={"/products/" + encodeURIComponent(listing.id)}>Manage listing</Link>;
  /** Submit the proposed amount in integer cents and navigate through saved offers after confirmation. */
  async function submit(event: FormEvent) { event.preventDefault(); setBusy(true); setFeedback(""); try { await api("/api/offers", { method: "POST", body: JSON.stringify({ sellerId: listing.sellerId, productId: listing.id, amount: Math.round(Number(amount) * 100) }) }); setFeedback("Offer sent. Visit My offers to negotiate."); } catch (e) { setFeedback(e instanceof Error ? e.message : "Unable to send offer"); } finally { setBusy(false); } }
  /** Save the current listing to the verified account wishlist. */
  async function save() { setBusy(true); try { await api("/api/favourites", { method: "POST", body: JSON.stringify({ sellerId: listing.sellerId, productId: listing.id }) }); setFeedback("Saved to favourites."); } catch(e) { setFeedback(e instanceof Error ? e.message : "Unable to save"); } finally { setBusy(false); } }
  return <section><div className="feature-actions"><Link href={"/chat/" + encodeURIComponent(listing.sellerId)}>Contact seller</Link><button disabled={busy} onClick={save}>Save to favourites</button><Link href="/offers">My offers</Link></div><form className="feature-form" onSubmit={submit}><label>Offer in EUR<input required type="number" min="0.01" step="0.01" value={amount} onChange={e => setAmount(e.target.value)} /></label><button disabled={busy}>Make offer</button></form>{feedback && <p role="status">{feedback}</p>}</section>;
}
