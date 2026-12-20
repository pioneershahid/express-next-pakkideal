// Purpose. Provides the standalone terms and conditions route.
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
// Import TandC from the @/components/Footer/TandC package.
import TandC from '@/components/Footer/TandC'

// Define Privacy. The body runs when the function is called.
export default function Privacy() {
  // The page composes the term content component into its route layout.
  return (
    <div className="relative overflow-x-hidden">
        {/* Render the reusable TandC component. */}
        <TandC/>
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
// Homepage and PrivacyPolicy imports are not used in the terms route.
//
// ISSUE 2 - DUPLICATE TERMS PRESENTATION
// ------------------------------------------------------------
// The separate Terms dialog should remain consistent with TandC if both are
// used.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
