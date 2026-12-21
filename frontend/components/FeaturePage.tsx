import Link from "next/link";

/** Provide a consistent heading and content container for feature or placeholder pages. */
export default function FeaturePage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="market-feature">
      <Link href="/" className="market-text-link">Back to marketplace</Link>
      <h1>{title}</h1>
      <div className="market-empty">{children}</div>
    </main>
  );
}
