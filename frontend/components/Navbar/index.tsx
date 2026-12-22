import Link from "next/link";
import { ArrowUpRight, Heart, MessageCircle, Plus, Search, UserRound, Handshake, Menu } from "lucide-react";
import { getCurrentUser } from "@/lib/backend";
import type { User } from "@/lib/types";

/** Resolve the verified session on the server and render marketplace navigation for the visitor. */
export default async function Navbar() {
  let user: User | null = null;
  try { user = await getCurrentUser(); } catch { /* Account page displays service errors. */ }
  return <header className="market-header">
    <div className="market-header-inner">
      <Link href="/" className="market-brand" aria-label="PakkiDeal home"><span className="brand-mark"><ArrowUpRight size={22} strokeWidth={2.8}/></span>Pakki<span>Deal</span></Link>
      <form className="header-search" action="/search" method="get"><Search size={19}/><input name="q" aria-label="Search marketplace" placeholder="What are you looking for?"/><button type="submit" aria-label="Search"><ArrowUpRight size={19}/></button></form>
      <nav className="market-nav" aria-label="Main navigation">
        <Link href="/search" className="nav-browse">Browse</Link>
        {user && <><Link href="/favourites" className="nav-icon" aria-label="Favourites" title="Favourites"><Heart size={21}/></Link><Link href="/chat" className="nav-icon" aria-label="Messages" title="Messages"><MessageCircle size={21}/></Link><Link href="/offers" className="nav-icon" aria-label="Offers" title="Offers"><Handshake size={21}/></Link></>}
        <Link href="/profile" className="nav-account"><UserRound size={20}/><span>{user ? "Account" : "Sign in"}</span></Link>
      </nav>
      <Link href="/products/new" className="market-action"><Plus size={19}/> <span>Place listing</span></Link>
    </div>
    <div className="category-nav"><div className="container-wide flex items-center gap-6 overflow-x-auto"><Link href="/search" className="font-semibold"><Menu size={17}/> All categories</Link><Link href="/categories/mobile-phones">Phones</Link><Link href="/categories/cars">Cars</Link><Link href="/categories/electronics">Electronics</Link><Link href="/categories/appliances">Appliances</Link><Link href="/categories/bikes">Bikes</Link><Link href="/search?category=other">Other</Link></div></div>
  </header>;
}

/**
 * Navbar - Shared marketplace search and navigation.
 *
 * No props; server resolves current user to show account-specific links.
 * Security: session-aware visibility is backed by protected routes and APIs.
 * RootLayout -> Navbar -> getCurrentUser()
 *   `-- links/forms -> /, /search, /categories/[id], /profile,
 *       /favourites, /chat, /offers, /products/new
 */
