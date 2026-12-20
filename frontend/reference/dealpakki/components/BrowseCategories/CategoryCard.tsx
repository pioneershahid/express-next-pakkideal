// Purpose. Displays a desktop category tile.
import React from 'react'

// The props supply title, artwork, and listing count.
const CategoryCard = ({catTitle,catImage,catListings}) => {
  // The JSX lays out that data and styles the card as a single visual unit.
  return (
<div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 ml-72 overflow-hidden gap-8 py-8">
<div className="flex justify-between items-start self-stretch flex-grow px-10 py-0.5">
  {/* Group the related elements in a layout container. It arranges children vertically, clips overflowing content, uses rounded corners, applies responsive visibility or layout. */}
  <div className="flex flex-col justify-start items-start flex-grow-0 flex-shrink-0 h-[200px] w-[180px] relative overflow-hidden gap-[13.79310417175293px] pb-2 rounded-[17.24px] bg-neutral-50 border border-[#e8e7e6]">
    {/* Display the image from {catImage}. */}
    <img
      src={catImage}
      className="self-stretch flex-grow-0 flex-shrink-0 h-[100px] object-cover"
    />
    {/* Group the related elements in a layout container. It arranges children vertically, spaces children across the available width, aligns items on the cross axis. */}
    <div className="flex flex-col justify-between items-center self-stretch flex-grow relative px-[6.896552085876465px] pb-[6.896552085876465px]">
      <p className="flex-grow-0 flex-shrink-0 text-base text-left capitalize text-[#191200]">
        {catTitle}
      </p>
      <p className="flex-grow-0 flex-shrink-0 text-xs text-left capitalize text-[#95928a]">
        {catListings}
      </p>
      <div className="flex flex-col justify-center items-end self-stretch flex-grow-0 flex-shrink-0 gap-[8.62069034576416px]">
        {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, uses rounded corners. */}
        <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative rounded-[100px]">
          <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-[8.62069034576416px]">
            <p className="flex-grow-0 flex-shrink-0 text-[10px] font-medium text-left uppercase text-[#191200]">
              Browse
            </p>
          </div>
          {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
          <svg
            width={15}
            height={15}
            viewBox="0 0 15 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="flex-grow-0 flex-shrink-0 w-[13.79px] h-[13.79px] relative"
            preserveAspectRatio="none"
          >
            <path
              d="M5.48303 10.6551L8.93131 7.20685L5.48303 3.75858"
              stroke="#191200"
              stroke-width="1.14943"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  </div>
</div>
</div>
  )
}

// Export CategoryCard as the default value of this module.
export default CategoryCard

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - CARD DOES NOT NAVIGATE
// ------------------------------------------------------------
// The desktop tile displays category artwork and counts but has no selection
// action.
//
// ISSUE 2 - IMAGE ALT TEXT
// ------------------------------------------------------------
// catImage is rendered without alt text.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
