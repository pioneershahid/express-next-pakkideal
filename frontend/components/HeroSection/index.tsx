import Image from "next/image";
import Link from "next/link";

/** Render the storefront introduction and links to marketplace actions. */
export default function Hero() {
  return (
    <section className="market-hero" aria-label="Marketplace introduction">
      <div className="market-hero-main">
        <div className="market-hero-copy">
          <h1>Find your next great deal.</h1>
          <p>Explore categories and get ready to list the things you no longer need.</p>
          <Link href="#categories" className="market-action">Browse categories</Link>
        </div>
        <Image src="/image1.png" alt="Marketplace collection" width={365} height={325} className="market-hero-image" priority />
      </div>
      <div className="market-hero-secondary">
        <h2>Make room for something new.</h2>
        <Link href="/profile/manage-listings" className="market-text-link">Manage your listings</Link>
        <Image src="/image2.png" alt="Items to discover" width={280} height={200} className="market-secondary-image" />
      </div>
    </section>
  );
}
