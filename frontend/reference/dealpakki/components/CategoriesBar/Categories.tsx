// Purpose. Renders clickable options for a category bar.
import React from "react";

// Define the CategoryBluePrint React component with incoming props { names, onCategoryClick }. It returns the interface rendered by its caller.
const CategoryBluePrint = ({ names, onCategoryClick }) => {
  // Define the category click event handler receiving category. Its body performs the action when the event occurs.
  const handleCategoryClick = (category) => {
    // Call onCategoryClick with the supplied arguments to perform this operation.
    onCategoryClick(category);
    // Write diagnostic information to the developer console.
    console.log(category)
  };

  // The map converts category names into options.
  // The click handler forwards the chosen name to the callback supplied by the parent.
  return (
    <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 h-[55px] relative overflow-auto gap-6 padding-x py-1 bg-white border-t-0 border-r-0 border-b border-l-0 border-[#b8b6b0]">
      <p className="flex-grow-0 flex-shrink-0 w-[111px] text-xs font-medium text-left uppercase text-[#b8b6b0]">
        CATEGORIES
      </p>
      {/* Render a repeated interface element for each item in the collection. */}
      {names.map((name) => (
        <div
          key={name}
          className="flex justify-center items-center flex-grow-0 flex-shrink-0 relative gap-[5px] pr-5 py-0 rounded-tl-[100px] rounded-bl-[100px] bg-white"
          onClick={() => handleCategoryClick(name)}
          style={{ cursor: "pointer" }}
        >
          <p className="flex-grow-0 flex-shrink-0 text-xs text-left capitalize text-[#191200]">
            {name}
          </p>
        </div>
      ))}
    </div>
  );
};

// Export CategoryBluePrint as the default value of this module.
export default CategoryBluePrint;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - CLICKABLE DIV OPTIONS
// ------------------------------------------------------------
// Category choices use click handlers without semantic links or buttons. Add
// keyboard access and selected-state semantics.
//
// ISSUE 2 - DEBUG LOG
// ------------------------------------------------------------
// Each category click logs its name.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
