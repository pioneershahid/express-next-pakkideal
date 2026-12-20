// Purpose. Displays one selected image with a delete action.

import React from 'react'

// Define the ImagePreview React component with incoming props {url, onDelete}. It returns the interface rendered by its caller.
const ImagePreview = ({url, onDelete}) => {
  // The delete control invokes onDelete to let the owner remove the item.
  return (
<div className="flex flex-col justify-start items-start flex-grow-0 flex-shrink-0 relative overflow-hidden gap-2.5 bg-white">
      {/* Display the image from {url} with alternative text. */}
      <img src={url} alt='AdPreview' className="self-stretch flex-grow object-cover w-48 h-44"/>
      {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis. */}
      <div className="flex justify-start items-center flex-grow-0 flex-shrink-0">
        <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-[7.5px] px-[1.5px]">
      <div className="flex-grow-0 flex-shrink-0 w-4 h-4 relative overflow-hidden rounded-lg bg-white border border-[#d0d5dd]">
      {/* Render the input control for "projectCover" with input type "radio". */}
      <input type="radio" id="projectCover" name="projectCover" className="hidden" />
      </div>
    </div>
    <p className="flex-grow-0 flex-shrink-0 text-sm text-left capitalize text-[#191200] ">
      Set as project cover
    </p>
  </div>
  {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis. */}
  <div className="flex justify-center items-center flex-grow-0 flex-shrink-0 absolute left-[107px] top-0 gap-[9px] p-2.5">
    <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 h-8 px-[7px] rounded-[75px] bg-white/90 backdrop-blur-[10px]">
      <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-[7.5px] px-[1.5px]">
        {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
        <svg
          width={16}
          height={15}
          viewBox="0 0 16 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="flex-grow-0 flex-shrink-0 w-[15px] h-[15px] relative"
          preserveAspectRatio="none"
        >
          <path
            d="M11.125 1.87494C11.2892 1.71079 11.484 1.58058 11.6985 1.49174C11.913 1.4029 12.1429 1.35718 12.375 1.35718C12.6071 1.35718 12.837 1.4029 13.0515 1.49174C13.266 1.58058 13.4608 1.71079 13.625 1.87494C13.7892 2.0391 13.9194 2.23397 14.0082 2.44845C14.097 2.66292 14.1428 2.8928 14.1428 3.12494C14.1428 3.35709 14.097 3.58696 14.0082 3.80144C13.9194 4.01592 13.7892 4.21079 13.625 4.37494L5.1875 12.8124L1.75 13.7499L2.6875 10.3124L11.125 1.87494Z"
            stroke="#6B510B"
            stroke-width="1.25"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </div>
    </div>
    <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 h-8 px-[7px] rounded-[75px] bg-white/90 backdrop-blur-[10px]">
      <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-[7.5px] px-[1.5px] cursor-pointer"
      onClick={onDelete}>
        {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
        <svg
          width={16}
          height={15}
          viewBox="0 0 16 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="flex-grow-0 flex-shrink-0 w-[15px] h-[15px] relative"
          preserveAspectRatio="none"
        >
          <path
            d="M2.375 3.75H3.625M3.625 3.75H13.625M3.625 3.75V12.5C3.625 12.8315 3.7567 13.1495 3.99112 13.3839C4.22554 13.6183 4.54348 13.75 4.875 13.75H11.125C11.4565 13.75 11.7745 13.6183 12.0089 13.3839C12.2433 13.1495 12.375 12.8315 12.375 12.5V3.75H3.625ZM5.5 3.75V2.5C5.5 2.16848 5.6317 1.85054 5.86612 1.61612C6.10054 1.3817 6.41848 1.25 6.75 1.25H9.25C9.58152 1.25 9.89946 1.3817 10.1339 1.61612C10.3683 1.85054 10.5 2.16848 10.5 2.5V3.75M6.75 6.875V10.625M9.25 6.875V10.625"
            stroke="#6B510B"
            stroke-width="1.25"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </div>
    </div>
  </div>
</div>
  )
}

// The URL prop supplies the preview source.
export default ImagePreview;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - DELETE ACCESSIBILITY
// ------------------------------------------------------------
// Ensure the delete control is a labeled keyboard-operable button.
//
// ISSUE 2 - RADIO SELECTION NOT PROPAGATED
// ------------------------------------------------------------
// The radio control has no selection callback or controlled value, so picking
// a primary photo does not update parent state.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
