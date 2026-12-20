// Purpose. Provides the entry component for selected category cards.
import React from 'react'
// Import CategoryBluePrint from ./Categories so this file can reuse that local module.
import CategoryBluePrint from './Categories';
// Import CategoriesBar from ./CategoryBar so this file can reuse that local module.
import CategoriesBar from './CategoryBar';
// Import CategoryIndex from ./CategoryIndex so this file can reuse that local module.
import CategoryIndex from './CategoryIndex';


// Define the SelectedCategoryCards React component with incoming props {selectedCategory}. It returns the interface rendered by its caller.
const SelectedCategoryCards = ({selectedCategory}) => {
    // Write diagnostic information to the developer console.
    console.log('FOO',selectedCategory)
  // The wrapper receives selectedCategory and passes it down to CategoryIndex, where data loading and listing rendering happen.
  return (
    <div>
        {/* Render the reusable CategoryIndex component with selectedCategory props. */}
        <CategoryIndex selectedCategory={selectedCategory}/>
    </div>
  )
}

// Export SelectedCategoryCards as the default value of this module.
export default SelectedCategoryCards;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - DEBUG OUTPUT
// ------------------------------------------------------------
// SelectedCategoryCards logs the selected category on render.
//
// ISSUE 2 - QUERY DEPENDENCY
// ------------------------------------------------------------
// CategoryIndex currently requests page five, so the wrapper may show no
// listings.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
