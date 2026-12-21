import Link from "next/link";

/** Render the storefront listing placeholder until the public catalogue contract exists. */
export default function ProductListings() {
  return (
    <section className="market-section">
      <h2>Latest listings</h2>
      <div className="market-empty">
        <p>Marketplace listings will appear here when the product catalogue is connected.</p>
        <Link href="/profile/manage-listings" className="market-text-link">Visit my listings</Link>
      </div>
    </section>
  );
}
