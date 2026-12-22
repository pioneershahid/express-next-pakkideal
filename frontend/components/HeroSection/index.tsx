import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Search } from "lucide-react";

/** The main search form uses a native GET request, so every search has a shareable URL. */
export default function Hero() {
  return <section className="market-hero">
    <div className="hero-copy">
      <p className="hero-kicker">Buy local. Sell simply.</p>
      <h1>Good finds.<br/> <em>Great deals.</em></h1>
      <p className="hero-description">Discover pre-loved treasures, connect with local sellers and find something worth keeping.</p>
      <form action="/search" method="get" className="hero-search"><Search size={22}/><input name="q" placeholder="Try a bike, phone or camera" aria-label="Find a product"/><button type="submit">Search <ArrowRight size={17}/></button></form>
      <div className="hero-quick"><span>Explore</span><Link href="/categories/electronics">Electronics</Link><Link href="/categories/bikes">Bikes</Link><Link href="/categories/cars">Cars</Link></div>
    </div>
    <div className="hero-photo"><Image src="/marketplace-hero.webp" alt="A bicycle, camera and furniture in a bright, welcoming room" fill sizes="(max-width: 760px) 100vw, 55vw" priority/></div>
  </section>;
}

/**
 * Hero - Homepage introduction, keyword search and featured categories.
 *
 * No props; native GET form sends q; Next Image renders promotional photo.
 * Home (/) -> Hero
 *   |-- search form -> /search?q=...
 *   |-- links -> /categories/electronics, /categories/bikes, /categories/cars
 *   `-- Image -> /marketplace-hero.webp
 */
