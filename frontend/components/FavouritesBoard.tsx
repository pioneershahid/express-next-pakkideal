"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/client-api";
type Favourite = { sellerId: string; productId: string; name: string };
/** Display private saved references, with removal routed through the current account. */
export default function FavouritesBoard() { const [items,setItems] = useState<Favourite[]>([]); const [error,setError] = useState(""); useEffect(() => { const controller = new AbortController(); api<{data: Favourite[]}>("/api/favourites", { signal: controller.signal }).then(result => setItems(result.data)).catch(e => { if (!controller.signal.aborted) setError(e.message); }); return () => controller.abort(); }, []);
  async function remove(item: Favourite) { try { await api("/api/favourites/" + encodeURIComponent(item.sellerId) + "/" + encodeURIComponent(item.productId), { method: "DELETE" }); setItems(old => old.filter(value => value.sellerId !== item.sellerId || value.productId !== item.productId)); } catch(e) { setError(e instanceof Error ? e.message : "Unable to remove favourite"); } }
  return <section>{error && <p className="error">{error}</p>}{!items.length && <p>No saved listings yet.</p>}{items.map(item => <article className="feature-card" key={item.sellerId + item.productId}><Link href={"/listings/" + encodeURIComponent(item.sellerId) + "/" + encodeURIComponent(item.productId)}>{item.name}</Link><button onClick={() => remove(item)}>Remove</button></article>)}</section>; }

/**
 * FavouritesBoard - Show and remove saved listings.
 *
 * No props; keeps favourites and errors in state.
 * Security: backend scopes favourites to authenticated user.
 * /favourites -> PrivateFeature -> FavouritesBoard
 *   |-- GET /api/favourites; DELETE /api/favourites/[sellerId]/[productId]
 *   `-- link -> /listings/[sellerId]/[productId]
 */
