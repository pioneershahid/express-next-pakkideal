// Purpose. Displays an alternate search dropdown.
import { useState } from 'react';

// Define the SearchBarWithDropdown React component with incoming props {}. It returns the interface rendered by its caller.
const SearchBarWithDropdown = ({}) => {
  // State holds visibility.
  const [dropdownVisible, setDropdownVisible] = useState(false);

  // The toggle handler opens or closes the dropdown, and the conditional branch renders the suggestions and controls.
  const toggleDropdown = () => {
    // Call setDropdownVisible to update dropdown visible state.
    setDropdownVisible(!dropdownVisible);
  };

  // Return the JSX tree that React renders for this component.
  return (
    <div className="search-bar">
      {/* Render a clickable button connected to {toggleDropdown}. It arranges children with flexbox, aligns items on the cross axis. */}
      <button
        id="all-button"
        className="flex justify-start items-center self-stretch flex-grow-0 flex-shrink-0 relative gap-2.5"
        onClick={toggleDropdown}
      >
        <p className="flex-grow-0 flex-shrink-0 text-xs text-left capitalize text-[#191200] pl-5">All</p>
        <div className="flex justify-center items-center self-stretch flex-grow-0 flex-shrink-0 relative gap-2.5 pt-0.5">
          {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
          <svg
            width="7"
            height="4"
            viewBox="0 0 7 4"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="flex-grow-0 flex-shrink-0"
            preserveAspectRatio="xMidYMid meet"
          >
            <path
              d="M1 0.75L3.5 3.25L6 0.75"
              stroke="#191200"
              stroke-linecap="round"
              stroke-linejoin="round"
            ></path>
          </svg>
        </div>
      </button>
      {/* Render this section only when the condition before && is truthy. */}
      {dropdownVisible && (
        <div className="dropdown-content">
          <div
  className="flex justify-start items-start flex-grow-0 flex-shrink-0 w-[400px]  overflow-hidden py-2.5 rounded-[5px] bg-white"
>
<div className="flex justify-start items-start self-stretch flex-grow">
  {/* Group the related elements in a layout container. It arranges children vertically, clips overflowing content, applies responsive visibility or layout. */}
  <div className="flex flex-col justify-start items-start flex-grow overflow-hidden gap-2.5">
    <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0">
      <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-2.5 px-2.5 pt-2.5 pb-[5px] bg-white">
        <p className="flex-grow-0 flex-shrink-0 text-[10px] text-left uppercase text-[#b8b6b0]">
          Top Searches Near You
        </p>
      </div>
      <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-2.5 p-2.5 bg-white">
        <p className="flex-grow-0 flex-shrink-0 text-xs text-left capitalize text-[#191200]">
          Samsung Galaxy S20+
        </p>
      </div>
      <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-2.5 p-2.5 bg-white">
        <p className="flex-grow-0 flex-shrink-0 text-xs text-left capitalize text-[#191200]">
          Samsung Galaxy Note 20 Ultra
        </p>
      </div>
      <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-2.5 p-2.5 bg-white">
        <p className="flex-grow-0 flex-shrink-0 text-xs text-left capitalize text-[#191200]">
          Samsung Galaxy Charger
        </p>
      </div>
    </div>
    <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0">
      <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-2.5 px-2.5 pt-2.5 pb-[5px] bg-white">
        <p className="flex-grow-0 flex-shrink-0 text-[10px] text-left uppercase text-[#b8b6b0]">
          All results
        </p>
      </div>
      <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-2.5 p-2.5 bg-white">
        <p className="flex-grow-0 flex-shrink-0 text-xs text-left capitalize text-[#191200]">
          Samsung Galaxy S20+
        </p>
      </div>
      <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-2.5 p-2.5 bg-white">
        <p className="flex-grow-0 flex-shrink-0 text-xs text-left capitalize text-[#191200]">
          Samsung Galaxy Note 20 Ultra
        </p>
      </div>
      <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-2.5 p-2.5 bg-white">
        <p className="flex-grow-0 flex-shrink-0 text-xs text-left capitalize text-[#191200]">
          Samsung Galaxy Charger
        </p>
      </div>
      <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-2.5 p-2.5 bg-white">
        <p className="flex-grow-0 flex-shrink-0 text-xs text-left capitalize text-[#191200]">
          Samsung Galaxy Note 20 Ultra
        </p>
      </div>
      <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-2.5 p-2.5 bg-white">
        <p className="flex-grow-0 flex-shrink-0 text-xs text-left capitalize text-[#191200]">
          Samsung Galaxy Charger
        </p>
      </div>
    </div>
  </div>
</div>
</div>
        </div>
      )}
    </div>
  );
};

// Export SearchBarWithDropdown as the default value of this module.
export default SearchBarWithDropdown;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - DISCONNECTED ALTERNATE SEARCH
// ------------------------------------------------------------
// Visibility is toggled locally and suggestions are fixed. No backend search
// or selected product integration exists.
//
// ISSUE 2 - DUPLICATE SEARCH UI
// ------------------------------------------------------------
// The active navbar uses SearchBar and SearchbarDropDown; independent
// alternatives can diverge.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
