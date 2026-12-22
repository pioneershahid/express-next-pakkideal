import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categories } from "@/lib/categories";

/** Use the shared category IDs to link into real catalogue queries. */
export default function BrowseCategories() {
  return (
    <section className="market-section" id="categories">

      <div className="section-heading">
        <div>
          <h2>Shop by category</h2>
          <p>Find exactly what you are looking for.</p>
        </div>

        <Link href="/search" className="market-text-link">
          All categories <ArrowRight size={17} />
        </Link>
      </div>

      <div className="market-categories">

        {categories.map(category => (
          <Link
            key={category.id}
            href={"/categories/" + category.id}
            className="market-category"
          >
            <div className="category-picture">
              <Image
                src={category.image}
                alt=""
                width={160}
                height={110}
              />
            </div>

            <span>{category.name}</span>
          </Link>
        ))}

        <Link
          href="/search?category=other"
          className="market-category"
        >
          <div className="category-picture">
            <Image
              src="/category-other.webp"
              alt=""
              width={160}
              height={110}
            />
          </div>

          <span>More finds</span>
        </Link>

      </div>
    </section>
  );
}

/**
 * BrowseCategories - Homepage category navigation.
 *
 * No props; maps shared category metadata into image cards.
 * Home (/) -> BrowseCategories <- @/lib/categories
 *   `-- links -> /categories/[id], /search, /search?category=other
 */
