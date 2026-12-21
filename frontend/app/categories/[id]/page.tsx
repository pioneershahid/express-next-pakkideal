import { notFound } from "next/navigation";
import Catalogue from "@/components/ProductListings/Catalogue";
import FeaturePage from "@/components/FeaturePage";
import { categories } from "@/lib/categories";

/** Await the dynamic category ID, look it up in the shared category definitions and render its current page or not-found result. */
export default async function CategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const category = categories.find((item) => item.id === id);
  if (!category) notFound();
  return <FeaturePage title={category.name}><Catalogue initialCategory={id} /></FeaturePage>;
}
