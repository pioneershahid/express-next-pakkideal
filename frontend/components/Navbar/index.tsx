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
          <Link href="/products">Products</Link>
          <Link href="/blogs">Blogs</Link>
          <Link href="/orders">Orders</Link>
          <Link href="/chat">Chat</Link>
          <Link href="/files">Files</Link>
          <Link href="/profile">{user ? "My account" : unavailable ? "Account" : "Sign in"}</Link>
        </nav>
        <Link href="/profile/manage-listings" className="market-action">My listings</Link>
      </div>
    </header>
  );
}
