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
 * BROWSE CATEGORIES — DATA-DRIVEN CATEGORY NAVIGATION
 *
 * Purpose:
 * Displays the marketplace's category navigation section.
 * Generates category cards dynamically from shared category
 * data and provides links to category-specific product pages.
 *
 * Responsibilities:
 * - Display the section heading and introductory description.
 * - Import shared category definitions from the lib directory.
 * - Generate category cards dynamically from an array.
 * - Display each category's image and name.
 * - Construct category-specific navigation URLs.
 * - Provide an All categories link to the search route.
 * - Provide a static More finds card for additional discovery.
 *
 * Dependencies:
 *
 * - next/image
 *   Provides optimised image rendering.
 *   Code: import Image from "next/image";
 *
 * - next/link
 *   Provides internal application navigation.
 *   Code: import Link from "next/link";
 *
 * - lucide-react
 *   Provides reusable SVG icon components.
 *   Code: import { ArrowRight } from "lucide-react";
 *
 * - Shared category data
 *   Provides category IDs, names and image references.
 *   Code: import { categories } from "@/lib/categories";
 *
 *
 * PROGRAMMING CONCEPTS
 * ==========================================================
 *
 * 1. ES Module Imports (JavaScript)
 *
 *    Import components and shared data from other modules.
 *    Default imports retrieve a module's default export.
 *    Named imports retrieve specific named exports.
 *
 *    Code reference:
 *      import Image from "next/image";
 *      import Link from "next/link";
 *      import { ArrowRight } from "lucide-react";
 *      import { categories } from "@/lib/categories";
 *
 *
 * 2. Path Aliases (TypeScript / Project Configuration)
 *
 *    Use @/ to simplify imports from configured project
 *    directories instead of long relative paths.
 *
 *    Code reference:
 *      import { categories } from "@/lib/categories";
 *
 *
 * 3. React Functional Components (React)
 *
 *    Define BrowseCategories as a reusable function
 *    that returns JSX describing its user interface.
 *
 *    Code reference:
 *      export default function BrowseCategories() {
 *        return (...);
 *      }
 *
 *
 * 4. Default Export (JavaScript)
 *
 *    Make BrowseCategories the primary export of this file
 *    so it can be imported and rendered by the Home component.
 *
 *    Code reference:
 *      export default function BrowseCategories()
 *
 *    Usage in the Home component:
 *      import BrowseCategories from "@/components/BrowseCategories";
 *      <BrowseCategories />
 *
 *
 * 5. JSX (React)
 *
 *    Describe the user interface using HTML-like syntax
 *    within JavaScript or TypeScript.
 *
 *    Code reference:
 *      <section className="market-section" id="categories">
 *        ...
 *      </section>
 *
 *
 * 6. Semantic HTML (HTML)
 *
 *    Use meaningful HTML elements to describe the purpose
 *    and structure of the category navigation section.
 *
 *    Code reference:
 *      <section>
 *      <h2>Shop by category</h2>
 *      <p>Find exactly what you are looking for.</p>
 *
 *
 * 7. Heading Hierarchy (HTML / Accessibility)
 *
 *    Use an h2 heading for this subsection of the homepage,
 *    following the main h1 heading in the Hero component.
 *
 *    Code reference:
 *      <h2>Shop by category</h2>
 *
 *
 * 8. HTML IDs and URL Fragments (HTML / Web)
 *
 *    Assign a unique identifier to the section.
 *    This allows direct navigation using URL fragments.
 *
 *    Code reference:
 *      <section className="market-section" id="categories">
 *
 *    Example usage elsewhere:
 *      <Link href="/#categories">Browse categories</Link>
 *
 *
 * 9. CSS Class Assignment (React / CSS)
 *
 *    Associate JSX elements with external CSS rules
 *    responsible for layout and visual presentation.
 *
 *    Code reference:
 *      className="market-section"
 *      className="section-heading"
 *      className="market-categories"
 *      className="market-category"
 *      className="category-picture"
 *
 *
 * 10. Arrays (JavaScript)
 *
 *     Work with an ordered collection of category data
 *     imported from a shared module.
 *
 *     Code reference:
 *       categories.map(...)
 *
 *     Illustrative array:
 *       ["Electronics", "Bikes", "Cars"]
 *
 *
 * 11. Objects (JavaScript)
 *
 *     Represent each category as a collection of related
 *     properties, including an ID, name and image.
 *
 *     Code reference:
 *       category.id
 *       category.name
 *       category.image
 *
 *     Illustrative object:
 *       {
 *         id: "electronics",
 *         name: "Electronics",
 *         image: "/category-electronics.webp"
 *       }
 *
 *
 * 12. Arrays of Objects (JavaScript)
 *
 *     Organise multiple category objects inside an array.
 *     Each object contains the data required to render
 *     an individual category card.
 *
 *     Code reference:
 *       categories.map(category => ...)
 *
 *     Illustrative data structure:
 *       [
 *         { id: "electronics", name: "Electronics", image: "..." },
 *         { id: "bikes", name: "Bikes", image: "..." }
 *       ]
 *
 *
 * 13. Object Property Access / Dot Notation (JavaScript)
 *
 *     Access individual values stored inside an object
 *     using the object.property syntax.
 *
 *     Code reference:
 *       category.id
 *       category.image
 *       category.name
 *
 *
 * 14. Array.map() Method (JavaScript)
 *
 *     Transform each category object into a React element.
 *     The map method returns a new array without inherently
 *     modifying the original category array.
 *
 *     Code reference:
 *       categories.map(category => (
 *         <Link>...</Link>
 *       ))
 *
 *     Simple JavaScript example:
 *       [1, 2, 3].map(number => number * 2)
 *       Result: [2, 4, 6]
 *
 *
 * 15. Arrow Functions (JavaScript)
 *
 *     Use concise function syntax to describe how each
 *     category object should be transformed into JSX.
 *
 *     Code reference:
 *       category => (
 *         <Link>...</Link>
 *       )
 *
 *
 * 16. Callback Functions (JavaScript)
 *
 *     Pass a function into the map method.
 *     The method executes the callback for each array item.
 *     The category parameter represents the current item.
 *
 *     Code reference:
 *       categories.map(category => ...)
 *
 *
 * 17. Implicit Return (JavaScript)
 *
 *     Return an expression from an arrow function without
 *     explicitly writing the return keyword.
 *
 *     Code reference:
 *       category => (
 *         <Link>...</Link>
 *       )
 *
 *     Equivalent explicit return:
 *       category => {
 *         return <Link>...</Link>;
 *       }
 *
 *
 * 18. JSX Expressions (React)
 *
 *     Use curly braces to evaluate JavaScript expressions
 *     and insert their values into JSX.
 *
 *     Code reference:
 *       {categories.map(...)}
 *       {category.name}
 *       src={category.image}
 *       key={category.id}
 *
 *
 * 19. List Rendering (React)
 *
 *     Generate a collection of React elements by mapping
 *     over an array of data.
 *
 *     Code reference:
 *       {categories.map(category => (
 *         <Link key={category.id}>...</Link>
 *       ))}
 *
 *
 * 20. React Keys (React)
 *
 *     Assign a stable, unique identity to each element
 *     generated from the category array.
 *
 *     Keys help React identify elements when items are
 *     added, removed, updated or reordered.
 *
 *     Code reference:
 *       key={category.id}
 *
 *     Example key:
 *       key="electronics"
 *
 *     Category IDs must be unique among sibling elements.
 *
 *
 * 21. Reconciliation (React)
 *
 *     React compares rendered element trees during updates.
 *     Stable keys help React match existing list elements
 *     with their corresponding items in the updated data.
 *
 *     Code reference:
 *       key={category.id}
 *
 *
 * 22. Props (React)
 *
 *     Pass configuration values to child components
 *     to control their behaviour and presentation.
 *
 *     Code reference:
 *       <ArrowRight size={17} />
 *       <Image width={160} height={110} />
 *       <Link href="/search" />
 *
 *
 * 23. Dynamic Props (React)
 *
 *     Supply component properties using values from
 *     the current category object instead of hardcoded data.
 *
 *     Code reference:
 *       src={category.image}
 *       href={"/categories/" + category.id}
 *
 *
 * 24. Children Prop (React)
 *
 *     Pass nested content between a component's opening
 *     and closing tags.
 *
 *     Code reference:
 *       <Link href="/search" className="market-text-link">
 *         All categories <ArrowRight size={17} />
 *       </Link>
 *
 *     The text and ArrowRight element become Link's children.
 *
 *
 * 25. String Concatenation (JavaScript)
 *
 *     Combine a fixed route prefix with a dynamic category ID
 *     to construct the destination URL.
 *
 *     Code reference:
 *       href={"/categories/" + category.id}
 *
 *     Example result:
 *       /categories/electronics
 *
 *     Alternative using a template literal:
 *       href={`/categories/${category.id}`}
 *
 *
 * 26. Dynamic URL Construction (JavaScript / Next.js)
 *
 *     Generate category-specific navigation destinations
 *     using identifiers from the shared category data.
 *
 *     Code reference:
 *       href={"/categories/" + category.id}
 *
 *     Example destinations:
 *       /categories/electronics
 *       /categories/bikes
 *       /categories/cars
 *
 *     The destination route is implemented separately.
 *
 *
 * 27. Client-Side Navigation (Next.js)
 *
 *     Use Next.js Link for internal route navigation,
 *     with support for client-side transitions and prefetching.
 *
 *     Code reference:
 *       <Link href="/search">...</Link>
 *       <Link href={"/categories/" + category.id}>...</Link>
 *
 *
 * 28. URL Query Parameters (Web Fundamentals)
 *
 *     Pass category information to the search route
 *     using a query string.
 *
 *     Code reference:
 *       href="/search?category=other"
 *
 *     Breakdown:
 *       /search  -> Destination route
 *       category -> Parameter name
 *       other    -> Parameter value
 *
 *
 * 29. Dynamic Text Rendering (React)
 *
 *     Display text using values from the current
 *     category object.
 *
 *     Code reference:
 *       <span>{category.name}</span>
 *
 *
 * 30. Image Optimisation (Next.js)
 *
 *     Use the Next.js Image component to support
 *     optimised image delivery.
 *
 *     Code reference:
 *       <Image
 *         src={category.image}
 *         alt=""
 *         width={160}
 *         height={110}
 *       />
 *
 *
 * 31. Intrinsic Image Dimensions (Next.js / Web)
 *
 *     Provide image dimensions to establish an intrinsic
 *     aspect ratio and help reserve layout space.
 *
 *     Code reference:
 *       width={160}
 *       height={110}
 *
 *     Aspect ratio: 160:110, or 16:11.
 *     CSS can control the actual displayed dimensions.
 *
 *
 * 32. Cumulative Layout Shift / CLS (Web Performance)
 *
 *     Reduce unexpected layout movement by providing
 *     image dimensions before the image finishes loading.
 *
 *     Code reference:
 *       <Image width={160} height={110} ... />
 *
 *
 * 33. Decorative Image Accessibility (Accessibility)
 *
 *     Use empty alternative text when an image is decorative
 *     and its meaning is already communicated by nearby text.
 *
 *     Code reference:
 *       <Image src={category.image} alt="" ... />
 *       <span>{category.name}</span>
 *
 *     This avoids redundant screen reader announcements
 *     when the image provides no additional information.
 *
 *
 * 34. Static Assets (Next.js)
 *
 *     Reference public image assets through root-relative
 *     URLs, normally served from the public directory.
 *
 *     Code reference:
 *       src="/category-other.webp"
 *
 *     Expected asset location:
 *       public/category-other.webp
 *
 *
 * 35. Static Rendering vs Data-Driven Rendering (React)
 *
 *     Combine dynamically generated category cards with
 *     a manually defined More finds card.
 *
 *     Dynamic code reference:
 *       categories.map(category => (
 *         <Link>...</Link>
 *       ))
 *
 *     Static code reference:
 *       <Link href="/search?category=other">
 *         ...
 *         <span>More finds</span>
 *       </Link>
 *
 *     The static card remains present regardless of the
 *     number of items in the category array.
 *
 *
 * 36. Single Source of Truth / SSOT (Architecture)
 *
 *     Consume shared category definitions instead of
 *     maintaining separate copies of category data.
 *
 *     Code reference:
 *       import { categories } from "@/lib/categories";
 *
 *     Components using the shared array can reflect changes
 *     to the category definitions without duplicating data.
 *
 *
 * 37. DRY Principle (Software Engineering)
 *
 *     Don't Repeat Yourself.
 *
 *     Define one category card rendering pattern instead
 *     of manually duplicating JSX for every category.
 *
 *     Code reference:
 *       categories.map(category => (
 *         <Link key={category.id}>
 *           ...
 *         </Link>
 *       ))
 *
 *
 * 38. Separation of Data and Presentation (Architecture)
 *
 *     Store category definitions separately from the
 *     component responsible for displaying them.
 *
 *     Code reference:
 *       import { categories } from "@/lib/categories";
 *
 *     Data layer:
 *       lib/categories.ts
 *
 *     Presentation layer:
 *       components/BrowseCategories.tsx
 *
 *
 * 39. Component Composition (React)
 *
 *     Combine native HTML elements, Next.js components
 *     and third-party icon components into one reusable UI.
 *
 *     Code reference:
 *       <Link>
 *         <div className="category-picture">
 *           <Image ... />
 *         </div>
 *         <span>{category.name}</span>
 *       </Link>
 *
 *
 * 40. Server Component Compatibility (React / Next.js)
 *
 *     Avoid unnecessary client-side state, effects and
 *     JavaScript event handlers.
 *
 *     This component can remain a Server Component in
 *     the Next.js App Router when imported in a server context.
 *
 *     Code reference:
 *       export default function BrowseCategories()
 *
 *     No "use client" directive or client-side hooks
 *     are required by the current implementation.
 *
 *
 * COMPONENT ARCHITECTURE
 * ==========================================================
 *
 *    Home
 *    └── BrowseCategories
 *        └── section (market-section, id="categories")
 *            ├── div (section-heading)
 *            │   ├── Heading and description
 *            │   └── Link (All categories)
 *            │
 *            └── div (market-categories)
 *                ├── categories.map()
 *                │   └── Dynamic category cards
 *                │       ├── Link
 *                │       ├── Image
 *                │       └── Category name
 *                │
 *                └── Static More finds card
 *                    ├── Link
 *                    ├── Image
 *                    └── Label
 *
 *
 * DATA FLOW
 * ==========================================================
 *
 *    Shared category definitions
 *        -> Import categories array
 *        -> Execute BrowseCategories component
 *        -> Iterate through categories using map()
 *        -> Access each category's id, image and name
 *        -> Construct category-specific URLs
 *        -> Generate React elements with stable keys
 *        -> Append the static More finds card
 *        -> Render the category navigation section
 *        -> User selects a category
 *        -> Navigate to the destination route
 *
 *
 * RELATED ROUTES
 * ==========================================================
 *
 *    /search
 *      General search page.
 *
 *    /categories/<category-id>
 *      Category-specific destination.
 *
 *    /search?category=other
 *      Search page with a category query parameter.
 *
 *    /#categories
 *      Direct navigation to this homepage section.
 *
 *
 * DESIGN PRINCIPLES
 * ==========================================================
 *
 * - Keep shared data separate from presentation logic.
 * - Prefer data-driven rendering over duplicated markup.
 * - Use stable and unique identifiers for React list keys.
 * - Keep category navigation consistent across the application.
 * - Support accessible images and semantic HTML.
 * - Avoid unnecessary client-side JavaScript.
 * - Delegate product retrieval and filtering to the
 *   appropriate category or search route.
 *
 * Maintenance Notes:
 * - Update shared category definitions when adding categories.
 * - Ensure category IDs are unique and stable.
 * - Ensure category image assets exist.
 * - Ensure generated category URLs resolve correctly.
 * - Verify the search route supports the category parameter.
 * - Consider extracting a CategoryCard component if the
 *   individual card implementation becomes more complex.
 */
