import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Search } from "lucide-react";

/** The main search form uses a native GET request, so every search has a shareable URL. */
export default function Hero() {
  return <section className="market-hero">
    <div className="hero-copy">
      <p className="hero-kicker">Buy local. Sell simply.</p>
      <h1>Good finds.<br/> <em>Great deals.</em></h1>
      <p className="hero-description">Discover pre-loved treasures, connect with local sellers and find something worth keeping.</p>
      <form action="/search" method="get" className="hero-search"><Search size={22}/><input name="q" placeholder="Try a bike, phone or camera" aria-label="Find a product"/><button type="submit">Search <ArrowRight size={17}/></button></form>
      <div className="hero-quick"><span>Explore</span><Link href="/categories/electronics">Electronics</Link><Link href="/categories/bikes">Bikes</Link><Link href="/categories/cars">Cars</Link></div>
    </div>
    <div className="hero-photo"><Image src="/marketplace-hero.webp" alt="A bicycle, camera and furniture in a bright, welcoming room" fill sizes="(max-width: 760px) 100vw, 55vw" priority/></div>
  </section>;
}


/**
 * HERO SECTION — MARKETPLACE INTRODUCTION AND SEARCH
 *
 * Purpose:
 * Provides the introductory section of the public marketplace.
 * Introduces the platform, enables product searches, provides
 * quick category navigation and displays a promotional image.
 *
 * Responsibilities:
 * - Display the marketplace heading and introductory content.
 * - Collect product search queries through a native HTML form.
 * - Submit search queries to the /search route using HTTP GET.
 * - Provide quick navigation to popular marketplace categories.
 * - Display a responsive, optimised promotional image.
 *
 * Dependencies:
 * - next/link: Client-side navigation between application routes.
 * - next/image: Optimised and responsive image rendering.
 * - lucide-react: Reusable SVG icon components.
 *
 * Programming Concepts:
 *
 * 1. ES Module Imports
 *    Use default imports for Link and Image, and named imports
 *    for ArrowRight and Search from the Lucide React library.
 *
 * 2. Third-Party Dependencies
 *    Reuse functionality provided by external packages instead
 *    of implementing navigation, image optimisation and icons
 *    entirely from scratch.
 *
 * 3. React Functional Components
 *    Define Hero as a reusable function that returns JSX.
 *
 * 4. Default Export
 *    Make Hero the primary export so it can be imported and
 *    rendered by the Home component.
 *
 * 5. JSX (JavaScript XML)
 *    Describe the user interface using HTML-like syntax within
 *    JavaScript or TypeScript.
 *
 * 6. JSX Expressions
 *    Use curly braces to pass JavaScript values to components,
 *    such as size={22} for an icon.
 *
 * 7. Props (Properties)
 *    Configure child components by passing values such as href,
 *    src, alt, size and sizes.
 *
 * 8. Boolean Props
 *    Use shorthand attributes such as fill and priority to
 *    pass Boolean true values to the Image component. fill={true}
 *
 * 9. Component Composition
 *    Combine native HTML elements, Next.js components and
 *    third-party icon components into one reusable section.
 *
 * 10. Semantic HTML
 *     Use section, h1, p, em, form, input and button elements
 *     to communicate the meaning and structure of the content.
 *
 * 11. Native HTML Forms
 *     Use built-in browser functionality to collect and submit
 *     user input without custom JavaScript event handlers.
 *
 * 12. HTTP GET Requests
 *     Submit search data through the URL using method="get".
 *     GET is appropriate for retrieving search results.
 *
 * 13. URL Query Parameters
 *     Use name="q" to identify the submitted search term.
 *     Example: /search?q=camera
 *
 * 14. URL Encoding
 *     Allow the browser to encode spaces and special characters
 *     when constructing the submitted query string.
 *
 * 15. Uncontrolled Inputs
 *     Allow the browser to manage the input value without
 *     introducing React state or useState.
 *
 * 16. Client-Side Navigation
 *     Use Next.js Link for internal navigation with support
 *     for client-side route transitions and prefetching.
 *
 * 17. Route-Based Navigation
 *     Use category-specific URLs to navigate to relevant
 *     marketplace sections, such as /categories/electronics.
 *
 * 18. Image Optimisation
 *     Use Next.js Image to support optimised image delivery,
 *     responsive image selection and loading strategies.
 *
 * 19. Static Assets
 *     Reference marketplace-hero.webp through a root-relative
 *     URL, normally served from the public directory.
 *
 * 20. Responsive Image Delivery
 *     Use the sizes prop to describe the expected image width
 *     at different viewport sizes.
 *     - Up to 760px: 100vw.
 *     - Above 760px: 55vw.
 *     CSS remains responsible for the actual visual layout.
 *
 * 21. Image Container Positioning
 *     Use the fill prop to size the image relative to its
 *     parent container. The parent must provide appropriate
 *     positioning and dimensions through CSS.
 *
 * 22. Web Performance
 *     Prioritise the prominent Hero image for early loading.
 *     This can help improve perceived loading performance
 *     and Largest Contentful Paint (LCP).
 *     Check the Next.js version for the preferred loading API.
 *
 * 23. Accessibility (a11y)
 *     Provide an accessible name for the search input through
 *     aria-label and descriptive alternative text for the image.
 *
 * 24. Server Component Compatibility
 *     Avoid unnecessary client-side state, effects and event
 *     handlers. In the Next.js App Router, this component can
 *     remain a Server Component when used in a server context.
 *
 * 25. CSS Class Assignment
 *     Use className to associate JSX elements with external
 *     CSS rules responsible for layout and visual presentation.
 *
 * 26. Separation of Concerns
 *     Keep introductory content, search input and navigation
 *     separate from product retrieval and search business logic.
 *
 * Architecture:
 *    Home
 *    └── Hero
 *        └── section (market-hero)
 *            ├── div (hero-copy)
 *            │   ├── Introductory content
 *            │   ├── Search form
 *            │   │   ├── Search icon
 *            │   │   ├── Search input (q)
 *            │   │   └── Submit button
 *            │   └── Quick category links
 *            └── div (hero-photo)
 *                └── Next.js Image
 *
 * Search Data Flow:
 *    User enters a search term
 *        -> Browser collects the input value
 *        -> User submits the form
 *        -> Browser constructs the query string
 *        -> GET /search?q=<search-term>
 *        -> Search route handles the submitted query
 *
 * Design Principles:
 * - Keep the component reusable, lightweight and maintainable.
 * - Prefer native browser functionality when sufficient.
 * - Avoid unnecessary client-side JavaScript and React state.
 * - Support accessibility, responsive design and performance.
 * - Delegate product retrieval and filtering to the search route.
 */
