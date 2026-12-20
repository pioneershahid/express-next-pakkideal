// Purpose. Lets the user select a category from a row.
"use client"

// Import React components and hooks for rendering and state.
import React, { useState } from 'react';

// State holds the active item.
const CategorySlider = ({ categories, onSelectCategory }) => {
  // React stores activeCategory across renders. setActiveCategory updates the state and requests a render.
  const [activeCategory, setActiveCategory] = useState(null);

  // Define the category click event handler receiving category. Its body performs the action when the event occurs.
  const handleCategoryClick = (category) => {
    // Call setActiveCategory to update active category state.
    setActiveCategory(category === activeCategory ? null : category);
  };

  // The map renders category options and marks the active one.
  return (
    <div className="flex justify-start items-start self-stretch flex-grow-0 flex-shrink-0 ml-[40px] overflow-hidden w-[300px] rounded-l-[20px] rounded-b-[20px]">
      <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 w-[300px] h-[550px] overflow-hidden p-10 bg-neutral-50 border-t-0 border-r border-b-0 border-l-0 border-[#e8e7e6]">
        {/* Render a repeated interface element for each item in the collection. */}
        {categories.map((category, index) => (
          <div
            key={index}
            className={`flex justify-start items-center flex-grow-0 flex-shrink-0 h-12 relative gap-2.5 px-4 border-t-0 border-r-0 border-b-0 border-l rounded-r-lg ${
              activeCategory === category ? 'border-[#6b510b] bg-red-500' : 'border-[#b8b6b0]'
            } cursor-pointer`}
            onClick={() => {
              // The click handler updates it and calls the parent callback.
              handleCategoryClick(category);
              // Call onSelectCategory with the supplied arguments to perform this operation.
              onSelectCategory(category);
            }}
          >
            <p className="flex-grow-0 flex-shrink-0 text-base text-left capitalize text-[#191200]">
              {category}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

// Export CategorySlider as the default value of this module.
export default CategorySlider;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - SELECTION CAN DIVERGE
// ------------------------------------------------------------
// Clicking the active category clears local selection but still calls
// onSelectCategory with that category. Parent content and slider may disagree.
//
// ISSUE 2 - INDEX KEYS
// ------------------------------------------------------------
// Use stable category names or IDs if options can reorder.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
