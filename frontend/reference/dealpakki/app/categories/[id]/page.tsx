// Purpose. Renders a category route selected by the URL.
// The dynamic folder makes an id segment available to the route.
'use client'

// Import Next.js hooks for navigation and route information.
import { useRouter } from 'next/navigation';
// Import BFooter from the @/components/Footer package.
import BFooter from '@/components/Footer';
// Import React components and hooks for rendering and state.
import React from 'react';
// Import SelectedCategoryCards from the @/components/CategoriesBar package.
import SelectedCategoryCards from '@/components/CategoriesBar';
// Import Sidebar from the @/components/BrowseCategories/Sidebar package.
import Sidebar from '@/components/BrowseCategories/Sidebar';

// Define the CategoryPage React component. It returns the interface rendered by its caller.
const CategoryPage = () => {


  // The current JSX shows the sidebar and footer and passes a fixed Automobiles category to SelectedCategoryCards.
  return (
    <div>
      <div className='flex flex-row m-8'>
        {/* Render the reusable Sidebar component. */}
        <Sidebar />
        {/* Render the reusable SelectedCategoryCards component with selectedCategory props. */}
        <SelectedCategoryCards selectedCategory={"Automobiles"} />
      </div>
      {/* Render the reusable BFooter component. */}
      <BFooter />
    </div>
  );
};

// Export CategoryPage as the default value of this module.
export default CategoryPage;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - URL CATEGORY IGNORED
// ------------------------------------------------------------
// The route always passes Automobiles instead of reading dynamic id. Other
// category URLs display the wrong listings.
//
// ISSUE 2 - DISCONNECTED SIDEBAR
// ------------------------------------------------------------
// Filters are not propagated to the listing query.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
