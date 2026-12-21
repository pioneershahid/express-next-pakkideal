import Image from "next/image";
import Link from "next/link";
import { categories } from "@/lib/categories";

/** Map the shared category definitions to links so the same IDs can be resolved by category pages. */
export default function BrowseCategories() {
  return (
    <section className="market-section" id="categories">
      <h2>Browse categories</h2>
      <div className="market-categories">
        {categories.map((category) => (
          <Link key={category.id} href={`/categories/${category.id}`} className="market-category">
            <Image src={category.image} alt="" width={144} height={105} />
            <span>{category.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
