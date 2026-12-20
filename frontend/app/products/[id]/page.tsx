import PrivateFeature from "@/components/PrivateFeature";
import ProductDetail from "@/components/ProductPage";

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) { const { id } = await params; return <PrivateFeature title="Product details"><ProductDetail key={id} id={id} /></PrivateFeature>; }
