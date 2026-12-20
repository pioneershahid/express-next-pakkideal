import { notFound } from "next/navigation";
import FeaturePage from "@/components/FeaturePage";
import { categories } from "@/lib/categories";

export default async function CategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const category = categories.find((item) => item.id === id);
  if (!category) notFound();
  return <FeaturePage title={category.name}><p>Category listings will be available when the catalogue API is implemented.</p></FeaturePage>;
}
