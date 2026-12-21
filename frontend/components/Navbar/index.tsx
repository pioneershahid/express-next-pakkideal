import Link from "next/link";
import { getCurrentUser } from "@/lib/backend";
import type { User } from "@/lib/types";

/** Verify session on the server and choose the account label based on the verified identity or service error. Render shared links for every page. */
export default async function Navbar() {
  let user: User | null = null;
  let unavailable = false;
  try {
    user = await getCurrentUser();
  } catch {
    unavailable = true;
  }
  return (
    <header className="market-header">
      <div className="market-header-inner">
        <Link href="/" className="market-brand">Pakki<span>Deal</span></Link>
        <nav className="market-nav" aria-label="Main navigation">
          <Link href="/#categories">Categories</Link>
          <Link href="/#categories">Browse listings</Link>
          {user && <><Link href="/offers">Offers</Link><Link href="/chat">Messages</Link><Link href="/favourites">Favourites</Link></>}
          <Link href="/profile">{user ? "My account" : unavailable ? "Account" : "Sign in"}</Link>
        </nav>
        <Link href="/products/new" className="market-action">Place listing</Link>
      </div>
    </header>
  );
}
