import Link from "next/link";

export default function Navbar() {
  return (
    <header className="market-header">
      <div className="market-header-inner">
        <Link href="/" className="market-brand">Deal<span>Pakki</span></Link>
        <nav className="market-nav" aria-label="Main navigation">
          <Link href="/#categories">Categories</Link>
          <Link href="/chat">Chat</Link>
          <Link href="/profile">Account</Link>
        </nav>
        <Link href="/profile/manage-listings" className="market-action">My listings</Link>
      </div>
    </header>
  );
}
