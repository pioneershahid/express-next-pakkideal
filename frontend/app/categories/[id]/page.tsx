import { notFound } from "next/navigation";
import FeaturePage from "@/components/FeaturePage";
import { categories } from "@/lib/categories";

export default function CategoryPage({ params }: { params: { id: string } }) {
  const category = categories.find((item) => item.id === params.id);
  if (!category) notFound();
  return <FeaturePage title={category.name}><p>Category listings will be available when the catalogue API is implemented.</p></FeaturePage>;
}
