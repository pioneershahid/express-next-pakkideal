// Purpose. Provides the standalone privacy policy route.
import Image from 'next/image'
// Import Navbar from the @/components/Navbar package.
import Navbar from '@/components/Navbar'
// Import CategoriesBar from the @/components/CategoriesBar package.
import CategoriesBar from '@/components/CategoriesBar'
// Import Hero from the @/components/HeroSection package.
import Hero from '@/components/HeroSection'
// Import TopSearches from the @/components/TopSearches package.
import TopSearches from '@/components/TopSearches'
// Import BrowseCategories from the @/components/BrowseCategories package.
import BrowseCategories from '@/components/BrowseCategories'
// Import Products from the @/components/ProductListings package.
import Products from '@/components/ProductListings'
// Import BFooter from the @/components/Footer package.
import BFooter from '@/components/Footer'
// Import PrivacyPolicy from the @/components/Footer/PrivacyPolicy package.
import PrivacyPolicy from '@/components/Footer/PrivacyPolicy'

// Define Privacy. The body runs when the function is called.
export default function Privacy() {
  // The route imports the policy content and composes it into the page layout.
  return (
    <div className="relative overflow-x-hidden">
        {/* Render the reusable PrivacyPolicy component. */}
        <PrivacyPolicy />
        <div className='w-full h-[100px] bg-white'>
        </div>
        {/* Render the reusable BFooter component. */}
        <BFooter />
      </div>
  )
}

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - UNUSED IMPORTS
// ------------------------------------------------------------
// Several homepage components are imported but not rendered. Simplify the
// privacy route imports.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
