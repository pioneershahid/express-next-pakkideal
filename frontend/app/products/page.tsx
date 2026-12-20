import FeaturePage from "@/components/FeaturePage";
import Link from "next/link";

export default function ProductsPage() {
  return <FeaturePage title="Products"><p>Private product listings will be connected during Step 6B.</p><Link href="/products/new" className="market-text-link">Create product</Link></FeaturePage>;
}
