// Purpose. Displays the listing detail text.
// Props carry the product fields.
import React from 'react'

// Define the AdDetails React component with incoming props { Brand, Condition, Description }. It returns the interface rendered by its caller.
const AdDetails = ({
  Brand,
  Condition,
  Description
}) => {
  // The returned markup labels and presents those fields.
  return (
    <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 gap-8 p-4 rounded-[20px] border border-[#e8e7e6]">
  <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative gap-4">
    <div className="flex flex-col justify-start items-start flex-grow-0 flex-shrink-0 gap-1">
      <div className="flex justify-start items-start flex-grow-0 flex-shrink-0 relative gap-2">
        <p className="flex-grow-0 flex-shrink-0 w-20 text-base text-left capitalize text-[#656054]">
          Make
        </p>
        <p className="flex-grow-0 flex-shrink-0 text-base font-medium text-left capitalize text-[#0b0800]">
          {Brand}
        </p>
      </div>
      <div className="flex justify-start items-start flex-grow-0 flex-shrink-0 relative gap-2">
        <p className="flex-grow-0 flex-shrink-0 w-20 text-base text-left capitalize text-[#656054]">
          condition
        </p>
        <p className="flex-grow-0 flex-shrink-0 text-base font-medium text-left capitalize text-[#0b0800]">
          {Condition}
        </p>
      </div>
    </div>
    <p className="self-stretch flex-grow-0 flex-shrink-0 w-[653px] text-base text-left capitalize text-[#656054]">
      {Description}
    </p>
  </div>
</div>
  )
}

// Export AdDetails as the default value of this module.
export default AdDetails;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - MISSING DISPLAY VALUES
// ------------------------------------------------------------
// Absent brand, description or condition props may render blank labels.
//
// ISSUE 2 - PLACEHOLDER ATTRIBUTE
// ------------------------------------------------------------
// The parent supplies mainCategory as Brand and sets Condition to New
// regardless of actual data.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
