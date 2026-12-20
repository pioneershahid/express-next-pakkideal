// Purpose. Displays the ad-submitted confirmation.
// Its close control delegates dismissal to the caller.
import React from 'react'

// Define the AdPosted React component with incoming props {closemodal}. It returns the interface rendered by its caller.
const AdPosted = ({closemodal}) => {
  // The JSX provides the confirmation copy and actions.
  return (
    <div><div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden">
    <div className="bg-black opacity-50 absolute inset-0 backdrop-blur-sm"></div>
    <div className="switch_view w-[40%] max-w-[1512px] h-[90%] relative">
      {/* Group the related elements in a layout container. It arranges children vertically, uses rounded corners. */}
      <div className="flex flex-col h-full overflow-y-auto rounded-xl bg-white">
        {/* Group the related elements in a layout container. It arranges children with flexbox, spaces children across the available width, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
        <div className="flex justify-between items-center self-stretch flex-grow-0 flex-shrink-0 h-20 relative overflow-hidden px-10 py-4 bg-white border-t-0 border-r-0 border-b border-l-0 border-[#e8e7e6]">
        <p className="flex-grow-0 flex-shrink-0 text-2xl text-left capitalize text-[#191200]">
          Ad Posted
        </p>
        <div
          onClick={closemodal}
          className="flex justify-start items-center flex-grow-0 flex-shrink-0 h-10 px-2 rounded-[100px] bg-white cursor-pointer"
        >
          <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-0.5">
            {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
            <svg
              width={20}
              height={20}
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="flex-grow-0 flex-shrink-0 w-5 h-5 relative"
              preserveAspectRatio="none"
            >
              <path
                d="M15 5L5 15M5 5L15 15"
                stroke="#6B510B"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
      <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 overflow-hidden gap-2.5 p-10 bg-white">
        {/* Group the related elements in a layout container. It arranges children vertically, clips overflowing content, applies responsive visibility or layout. */}
        <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-10">
          <p className="self-stretch flex-grow-0 flex-shrink-0 text-base text-center capitalize text-[#95928a]">
            Your Ad is now Live!
          </p>
          <div className='flex flex-col justify-center items-center self-stretch flex-grow-0 flex-shrink-0 gap-6'>
          {/* Display the image from 'checkmarks.png'. */}
          <img
          src='checkmarks.png'>
          </img>
          </div>
		</div>
	</div>
</div>
    </div>
    </div></div>
  )
}

// Export AdPosted as the default value of this module.
export default AdPosted

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - RELATIVE IMAGE PATH
// ------------------------------------------------------------
// checkmarks.png can resolve under a nested route instead of the public root.
//
// ISSUE 2 - NO CREATED LISTING LINK
// ------------------------------------------------------------
// The panel does not receive a created product ID or link to its detail page.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
