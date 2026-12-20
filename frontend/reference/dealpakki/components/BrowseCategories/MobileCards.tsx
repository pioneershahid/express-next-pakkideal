// Purpose. Displays one compact mobile category tile.
import React from 'react'

// The mobile title, image, and listing count come from props.
const MobileCards = ({mcatTitle,mcatImage,mcatListings}) => {
  // The JSX arranges them in the small-screen card.
  return (
    <div className="flex flex-col justify-center items-start self-stretch flex-grow-0 flex-shrink-0 overflow-hidden pb-4 bg-[#f3f2f2]">
    <div className="flex justify-start items-center self-stretch flex-grow-0 flex-shrink-0 h-[141px] gap-4 px-4">
      {/* Group the related elements in a layout container. It arranges children vertically, clips overflowing content, uses rounded corners, applies responsive visibility or layout. */}
      <div className="flex flex-col justify-start items-start flex-grow-0 flex-shrink-0 h-[140.38px] w-[120px] relative overflow-hidden gap-2 pb-2 rounded-[12.93px] bg-neutral-50 border-[0.75px] border-[#e8e7e6]">
        {/* Display the image from {mcatImage}. */}
        <img
          src={mcatImage}
          className="self-stretch flex-grow-0 flex-shrink-0 h-[75px] object-cover"
        />
        {/* Group the related elements in a layout container. It arranges children vertically, spaces children across the available width, aligns items on the cross axis. */}
        <div className="flex flex-col justify-between items-center self-stretch flex-grow relative px-[5.1724138259887695px]">
          <p className="flex-grow-0 flex-shrink-0 text-xs text-left capitalize text-[#191200]">
            {mcatTitle}
          </p>
          <p className="flex-grow-0 flex-shrink-0 text-[8px] text-left capitalize text-[#95928a]">
            {mcatListings}
          </p>
          <div className="flex flex-col justify-center items-end self-stretch flex-grow-0 flex-shrink-0 gap-[6.465517997741699px]">
            {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, uses rounded corners. */}
            <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative rounded-[100px]">
              <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-[6.465517044067383px]">
                <p className="flex-grow-0 flex-shrink-0 text-[6.465517044067383px] font-medium text-left uppercase text-[#191200]">
                  Browse
                </p>
              </div>
              {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
              <svg
                width={11}
                height={11}
                viewBox="0 0 11 11"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="flex-grow-0 flex-shrink-0 w-[10.34px] h-[10.34px] relative"
                preserveAspectRatio="none"
              >
                <path
                  d="M4.36206 8.10346L6.94827 5.51725L4.36206 2.93105"
                  stroke="#191200"
                  stroke-width="0.862069"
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

// Export MobileCards as the default value of this module.
export default MobileCards

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - STATIC TILE
// ------------------------------------------------------------
// The compact category card has no navigation action and mcatImage lacks alt
// text.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
