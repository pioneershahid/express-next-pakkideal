"use client";
import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { Heart, MessageCircle, Flag, Ban, Handshake } from "lucide-react";
import { api } from "@/lib/client-api";
import type { Listing } from "@/lib/types";

/** Keep offer and safety actions tied to the verified account through the existing same-origin APIs. */
// The userId is optional.
// This allows the component to distinguish between a visitor who has not signed in, the owner of the listing and another signed-in user.

export default function ListingActions({ listing, userId }: { listing: Listing; userId?: string }) {
  const [amount,setAmount] = useState(String(listing.price / 100));
  const [feedback,setFeedback] = useState(""); 
  const [error,setError] = useState(""); const [busy,setBusy] = useState(false);
  const [saved,setSaved] = useState(false); 
  const [reportOpen,setReportOpen] = useState(false); 
  const [reason,setReason] = useState(""); 
  const [blocked,setBlocked] = useState(false);

  /** Load existing wishlist membership so a returning visitor sees the correct saved state. */
  // Unlike .filter(), .some() returns a Boolean rather than an array.
  useEffect(()=>{if(!userId||userId===listing.sellerId)return;const controller=new AbortController();api<{data:{sellerId:string;productId:string}[]}>("/api/favourites",{signal:controller.signal}).then(result=>{if(!controller.signal.aborted)setSaved(result.data.some(item=>item.sellerId===listing.sellerId&&item.productId===listing.id));}).catch(()=>{});return()=>controller.abort();},[userId,listing.sellerId,listing.id]);
  if (!userId) return <div className="listing-actions"><Link className="market-action full-button" href="/profile"><MessageCircle size={18}/> Sign in to make an offer</Link><p className="muted text-sm">Sign in to make an offer or save this listing.</p></div>;
  if (userId === listing.sellerId) return <Link className="market-action full-button" href={"/products/"+encodeURIComponent(listing.id)}>Manage listing</Link>;
  /** Apply shared progress and feedback state to the individual requests. */
  async function run(action:()=>Promise<void>) { setBusy(true);setError("");setFeedback("");try{await action();}catch(e){setError(e instanceof Error?e.message:"Request failed");}finally{setBusy(false);} }
  /** Convert the entered amount to cents and send the proposed price to Express for validation. */
  function submit(e: FormEvent) { e.preventDefault(); void run(async()=>{await api("/api/offers",{method:"POST",body:JSON.stringify({sellerId:listing.sellerId,productId:listing.id,amount:Math.round(Number(amount)*100)})});setFeedback("Offer sent. Visit My offers to continue negotiating.");}); }
  /** Save or remove a listing using its exact seller and product identifiers. */
  function save() {void run(async()=>{if(saved){await api("/api/favourites/"+encodeURIComponent(listing.sellerId)+"/"+encodeURIComponent(listing.id),{method:"DELETE"});setSaved(false);setFeedback("Removed from favourites.");}else{await api("/api/favourites",{method:"POST",body:JSON.stringify({sellerId:listing.sellerId,productId:listing.id})});setSaved(true);setFeedback("Saved to favourites.");}});}
  /** Record a reason for moderation; the backend derives the reporter identity. */
  function report(e:FormEvent){e.preventDefault();void run(async()=>{await api("/api/reports",{method:"POST",body:JSON.stringify({sellerId:listing.sellerId,productId:listing.id,reason})});setReportOpen(false);setReason("");setFeedback("Report recorded.");});}
  /** Block the seller after a confirmation, preserving the existing server-side checks. */
  function block(){if(!window.confirm("Block this seller?"))return;void run(async()=>{await api("/api/blocks",{method:"POST",body:JSON.stringify({peerId:listing.sellerId})});setBlocked(true);setFeedback("Seller blocked. Manage blocked accounts in your profile.");});}
  return <section className="listing-actions">{!blocked&&<><p className="muted text-sm">Messaging becomes available once an offer is accepted.</p><button className="secondary-button full-button" disabled={busy} onClick={save}><Heart size={19} fill={saved?"currentColor":"none"}/>{saved?"Saved to favourites":"Save listing"}</button><form className="feature-form offer-form" onSubmit={submit}><label>Your offer (EUR)<input required type="number" min="0.01" step="0.01" value={amount} onChange={e=>setAmount(e.target.value)}/></label><button className="full-button" disabled={busy}><Handshake size={18}/> Make offer</button></form></>}{error&&<p role="alert" className="error">{error}</p>}{feedback&&<p role="status" className="success-message">{feedback}</p>}<Link className="market-text-link" href="/offers">View my offers</Link><div className="safety-actions"><button className="ghost" onClick={()=>setReportOpen(old=>!old)}><Flag size={14}/> Report</button><button className="ghost" disabled={busy||blocked} onClick={block}><Ban size={14}/> Block seller</button></div>{reportOpen&&<form className="feature-form" onSubmit={report}><label>Report reason<textarea value={reason} onChange={e=>setReason(e.target.value)} required maxLength={1000}/></label><button disabled={busy}>Submit report</button></form>}</section>;
}

/**
 * ListingActions - Buyer actions for a public listing.
 *
 * Props: listing and optional verified userId.
 * Guests see sign-in; owners see management; buyers can offer, save, report or block.
 * Security: the backend validates identity, listing access and each mutation.
 * /listings/[sellerId]/[id] -> ListingActions (listing, userId)
 *   |-- GET/POST/DELETE /api/favourites
 *   |-- POST /api/offers, /api/reports, /api/blocks
 *   `-- links -> /profile, /products/[id], /offers
 */
