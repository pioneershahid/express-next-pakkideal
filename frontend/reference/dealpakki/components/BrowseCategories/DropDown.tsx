// Purpose. Shows a collapsible category menu.
// The conditional list maps the supplied items into menu rows.
import { useState } from 'react';

// toggleDropdown flips that state.
const Dropdown = ({ items }) => {
  // The boolean state controls visibility.
  const [isOpen, setIsOpen] = useState(false);

  // Define toggleDropdown, this function runs when invoked by the surrounding code.
  const toggleDropdown = () => {
    // Call setIsOpen to update is open state.
    setIsOpen(!isOpen);
  };

  // Return the JSX tree that React renders for this component.
  return (
    <div className="relative">
      {/* Group the related elements in a layout container. It arranges children with flexbox, spaces children across the available width, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
      <div
        className="flex justify-between items-center self-stretch flex-grow-0 flex-shrink-0 h-10 relative overflow-hidden py-2.5 bg-white cursor-pointer"
        onClick={toggleDropdown}
      >
        <p className="flex-grow-0 flex-shrink-0 text-base font-medium text-left capitalize text-[#191200]">
          Brand
        </p>
        {/* dropdown svg */}
        <svg
          width={16}
          height={16}
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`flex-grow-0 flex-shrink-0 w-4 h-4 relative transition-transform ${
            isOpen ? 'rotate-180' : 'rotate-0'
          }`}
        >
          <path
            d="M12 10L8 6L4 10"
            stroke="#101828"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </div>
      {/* Render a repeated interface element for each item in the collection. */}
      {isOpen && (
        <div className="absolute z-10 top-full left-0 mt-2 w-48 bg-white border border-gray-300 rounded-md shadow-lg">
          {/* Dropdown content */}
          <div className="p-2">
            {/* Render a repeated interface element for each item in the collection. */}
            {items.map((item, index) => (
              <div key={index} className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-3">
                <div className="flex justify-center items-center flex-grow-0 flex-shrink-0 relative">
                  <div className="flex-grow-0 flex-shrink-0 w-5 h-5 relative overflow-hidden rounded-md bg-white border border-[#d0d5dd]" />
                </div>
                <p className="flex-grow-0 flex-shrink-0 text-sm text-left capitalize text-[#656054]">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Export Dropdown as the default value of this module.
export default Dropdown;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - DISPLAY-ONLY FILTER OPTIONS
// ------------------------------------------------------------
// The dropdown opens but individual items have no selection callback. Sidebar
// filtering cannot affect product results.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
