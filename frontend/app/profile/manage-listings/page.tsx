import FeaturePage from "@/components/FeaturePage";
import Link from "next/link";

export default function ListingsPage() {
  return <FeaturePage title="My listings"><p>Product management will be connected during the products frontend step.</p><Link href="/profile" className="market-text-link">My account</Link></FeaturePage>;
}
