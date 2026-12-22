import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";

/** Keep helpful marketplace and account links accessible on all viewport sizes. */
export default function Footer() {
  return <footer className="market-footer"><div className="footer-wrap container-wide">
    <div className="footer-brand"><Link href="/" className="market-brand"><span className="brand-mark"><ArrowUpRight size={22}/></span>Pakki<span>Deal</span></Link><p>Give good things a second life. Find and sell locally.</p><span className="footer-location"><MapPin size={16}/> Ireland</span></div>
    <nav aria-label="Marketplace footer"><h3>Marketplace</h3><Link href="/search">Browse listings</Link><Link href="/products/new">Place a listing</Link><Link href="/favourites">Favourites</Link></nav>
    <nav aria-label="Account footer"><h3>Your account</h3><Link href="/profile">Account overview</Link><Link href="/profile/manage-listings">My listings</Link><Link href="/offers">Offers</Link><Link href="/chat">Messages</Link></nav>
    <nav aria-label="Information footer"><h3>Help & information</h3><Link href="/profile/security">Account security</Link><Link href="/user-center/privacy">Privacy</Link><Link href="/user-center/t&c">Terms</Link><Link href="/tasks">Task manager</Link></nav>
  </div><div className="footer-bottom container-wide"><span>PakkiDeal Marketplace</span><span>Discover. Negotiate. Reuse.</span></div></footer>;
}

/**
 * Footer - Shared marketplace footer and navigation.
 *
 * No props; groups marketplace, account and information links.
 * RootLayout -> Footer
 *   `-- links -> /search, /products/new, /favourites, /profile,
 *       /profile/manage-listings, /offers, /chat, /profile/security,
 *       /user-center/privacy, /user-center/t&c, /tasks
 */
