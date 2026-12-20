// Purpose. Owns selection and navigation for the category bar.
"use client"

// Import React components and hooks for rendering and state.
import React from 'react';
// Import CategoryBluePrint from ./Categories so this file can reuse that local module.
import CategoryBluePrint from './Categories';
// Import React components and hooks for rendering and state.
import { useState } from 'react';
// Import Next.js hooks for navigation and route information.
import { useRouter } from 'next/navigation';
// Import CategoryIndex from ./CategoryIndex so this file can reuse that local module.
import CategoryIndex from './CategoryIndex';

// The names array seeds the options.
const categoryNames = ["Mobile Phone", "Electronics", "Appliances", "Health and Personal Care", "Toys", "Automobiles"]; 

// Define the CategoriesBar React component. It returns the interface rendered by its caller.
const CategoriesBar = () => {
    // Access Next.js client-side navigation for route changes.
    const router = useRouter();
    // React stores selectedCategory across renders. setSelectedCategory updates the state and requests a render.
    const [selectedCategory, setSelectedCategory] = useState(null);

    // The handler sets selectedCategory and navigates to the matching dynamic route.
    const handleCategoryClick = (category) => {
        // Call setSelectedCategory to update selected category state.
        setSelectedCategory(category);
        // Redirect to the selected category page
        router.push(`/categories/${category}`);
    };

    // JSX passes the options and selection to the two child views.
    return (
        <div>
            {/* Render the reusable CategoryBluePrint component with names, onCategoryClick props. */}
            <CategoryBluePrint names={categoryNames} onCategoryClick={handleCategoryClick} />
            <div className='temp_fix'>
              {/* Render the reusable CategoryIndex component with selectedCategory props. */}
              <CategoryIndex selectedCategory={selectedCategory}/>  
            </div>
        </div>
    );
}

// Export CategoriesBar as the default value of this module.
export default CategoriesBar;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - CATEGORY NAME MISMATCH
// ------------------------------------------------------------
// The fixed names include Mobile Phone and Automobiles, while sample database
// records use Electronics and Vehicles. Exact category filtering can miss
// records.
//
// ISSUE 2 - URL SELECTION
// ------------------------------------------------------------
// Local selectedCategory is not derived from the route and can disagree on
// direct navigation or browser history.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
