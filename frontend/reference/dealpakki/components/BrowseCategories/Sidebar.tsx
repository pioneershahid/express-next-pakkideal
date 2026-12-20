// Purpose. Renders the category sidebar.
// Its sections group labels and icons into menu rows.
import React from 'react'
// Import Dropdown from ./DropDown so this file can reuse that local module.
import Dropdown from './DropDown'

// Define the Sidebar React component. It returns the interface rendered by its caller.
const Sidebar = () => {

  // Set dropdownItems to a list of 5 entries.
  const dropdownItems = ['Samsung', 'Apple', 'Infinix', 'Sony Xperia', 'Huawei'];

  // The component contains sidebar navigation markup.
  return (
    <div>
        {/* Group the related elements in a layout container. It arranges children vertically, spaces children across the available width, clips overflowing content, applies responsive visibility or layout. */}
        <div className="flex flex-col justify-between items-start self-stretch flex-grow-0 flex-shrink-0 w-[219px] overflow-hidden pr-8 border-t-0 border-r border-b-0 border-l-0 border-[#e8e7e6]">
  <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative gap-6">
    <p className="flex-grow-0 flex-shrink-0 text-2xl text-left capitalize text-black">Filters</p>
    <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 gap-6">
      {/* Group the related elements in a layout container. It arranges children vertically, clips overflowing content, applies responsive visibility or layout. */}
      <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden">
        {/* Group the related elements in a layout container. It arranges children with flexbox, spaces children across the available width, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
        <div className="flex justify-between items-center self-stretch flex-grow-0 flex-shrink-0 h-10 relative overflow-hidden py-2.5 bg-white">
          <p className="flex-grow-0 flex-shrink-0 text-base font-medium text-left capitalize text-[#191200]">
            Price
          </p>
          {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
          <svg
            width={16}
            height={16}
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="flex-grow-0 flex-shrink-0 w-4 h-4 relative"
            preserveAspectRatio="xMidYMid meet"
          >
            <path
              d="M12 10L8 6L4 10"
              stroke="#101828"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
        {/* Group the related elements in a layout container. It arranges children with flexbox, uses rounded corners. */}
        <div className="self-stretch flex-grow-0 flex-shrink-0 h-14 relative rounded-lg">
          <div className="w-[187px] h-1.5 absolute left-[-1px] top-[7px] rounded bg-[#e8e7e6]" />
          <div className="w-[93.5px] h-2 absolute left-[46.75px] top-2">
            <div className="w-[94px] h-1.5 absolute left-[-1px] top-[-1px] rounded bg-[#ffc019]" />
            <div className="w-6 h-14 absolute left-[-12px] top-[-8px]">
              {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
              <svg
                width={34}
                height={33}
                viewBox="0 0 34 33"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="absolute left-[-1px] top-[-1px]"
                preserveAspectRatio="xMidYMid meet"
              >
                <g filter="url(#filter0_dd_395_24084)">
                  <circle cx="17.25" cy="12.5" r="10.5" fill="white" />
                  <circle cx="17.25" cy="12.5" r={10} stroke="#FFC019" />
                </g>
                <defs>
                  <filter
                    id="filter0_dd_395_24084"
                    x="0.75"
                    y={0}
                    width={33}
                    height={33}
                    filterUnits="userSpaceOnUse"
                    color-interpolation-filters="sRGB"
                  >
                    <feFlood flood-opacity={0} result="BackgroundImageFix" />
                    <feColorMatrix
                      in="SourceAlpha"
                      type="matrix"
                      values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                      result="hardAlpha"
                    />
                    <feMorphology
                      radius={2}
                      operator="erode"
                      in="SourceAlpha"
                      result="effect1_dropShadow_395_24084"
                    />
                    <feOffset dy={2} />
                    <feGaussianBlur stdDeviation={2} />
                    <feColorMatrix
                      type="matrix"
                      values="0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.06 0"
                    />
                    <feBlend
                      mode="normal"
                      in2="BackgroundImageFix"
                      result="effect1_dropShadow_395_24084"
                    />
                    <feColorMatrix
                      in="SourceAlpha"
                      type="matrix"
                      values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                      result="hardAlpha"
                    />
                    <feMorphology
                      radius={2}
                      operator="erode"
                      in="SourceAlpha"
                      result="effect2_dropShadow_395_24084"
                    />
                    <feOffset dy={4} />
                    <feGaussianBlur stdDeviation={4} />
                    <feColorMatrix
                      type="matrix"
                      values="0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.1 0"
                    />
                    <feBlend
                      mode="normal"
                      in2="effect1_dropShadow_395_24084"
                      result="effect2_dropShadow_395_24084"
                    />
                    <feBlend
                      mode="normal"
                      in="SourceGraphic"
                      in2="effect2_dropShadow_395_24084"
                      result="shape"
                    />
                  </filter>
                </defs>
              </svg>
              <p className="absolute left-[-16px] top-9 text-sm text-center capitalize text-[#656054]">
                Rs 5,000
              </p>
            </div>
            <div className="w-6 h-14 absolute left-[82px] top-[-8px]">
              {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
              <svg
                width={34}
                height={33}
                viewBox="0 0 34 33"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="absolute left-[-1px] top-[-1px]"
                preserveAspectRatio="xMidYMid meet"
              >
                <g filter="url(#filter0_dd_395_24087)">
                  <circle cx="17.25" cy="12.5" r="10.5" fill="white" />
                  <circle cx="17.25" cy="12.5" r={10} stroke="#FFC019" />
                </g>
                <defs>
                  <filter
                    id="filter0_dd_395_24087"
                    x="0.75"
                    y={0}
                    width={33}
                    height={33}
                    filterUnits="userSpaceOnUse"
                    color-interpolation-filters="sRGB"
                  >
                    <feFlood flood-opacity={0} result="BackgroundImageFix" />
                    <feColorMatrix
                      in="SourceAlpha"
                      type="matrix"
                      values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                      result="hardAlpha"
                    />
                    <feMorphology
                      radius={2}
                      operator="erode"
                      in="SourceAlpha"
                      result="effect1_dropShadow_395_24087"
                    />
                    <feOffset dy={2} />
                    <feGaussianBlur stdDeviation={2} />
                    <feColorMatrix
                      type="matrix"
                      values="0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.06 0"
                    />
                    <feBlend
                      mode="normal"
                      in2="BackgroundImageFix"
                      result="effect1_dropShadow_395_24087"
                    />
                    <feColorMatrix
                      in="SourceAlpha"
                      type="matrix"
                      values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                      result="hardAlpha"
                    />
                    <feMorphology
                      radius={2}
                      operator="erode"
                      in="SourceAlpha"
                      result="effect2_dropShadow_395_24087"
                    />
                    <feOffset dy={4} />
                    <feGaussianBlur stdDeviation={4} />
                    <feColorMatrix
                      type="matrix"
                      values="0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.1 0"
                    />
                    <feBlend
                      mode="normal"
                      in2="effect1_dropShadow_395_24087"
                      result="effect2_dropShadow_395_24087"
                    />
                    <feBlend
                      mode="normal"
                      in="SourceGraphic"
                      in2="effect2_dropShadow_395_24087"
                      result="shape"
                    />
                  </filter>
                </defs>
              </svg>
              <p className="absolute left-[-21px] top-9 text-sm text-center capitalize text-[#656054]">
                Rs 30,000
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Render the reusable Dropdown component with items props. */}
      <Dropdown items={dropdownItems} />
      {/* Group the related elements in a layout container. It arranges children vertically, clips overflowing content, applies responsive visibility or layout. */}
      <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 overflow-hidden">
        {/* Group the related elements in a layout container. It arranges children with flexbox, spaces children across the available width, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
        <div className="flex justify-between items-center self-stretch flex-grow-0 flex-shrink-0 h-10 relative overflow-hidden bg-white">
          <p className="flex-grow-0 flex-shrink-0 text-base font-medium text-left capitalize text-[#191200]">
            Condition
          </p>
          {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
          <svg
            width={16}
            height={16}
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="flex-grow-0 flex-shrink-0 w-4 h-4 relative"
            preserveAspectRatio="xMidYMid meet"
          >
            <path
              d="M12 10L8 6L4 10"
              stroke="#101828"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
        <div className="flex flex-col justify-start items-start flex-grow-0 flex-shrink-0 gap-2">
          {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis. */}
          <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-3">
            <div className="flex justify-center items-center flex-grow-0 flex-shrink-0 relative">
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
                <rect x="0.5" y="0.5" width={19} height={19} rx="5.5" fill="#FFF9E8" />
                <rect x="0.5" y="0.5" width={19} height={19} rx="5.5" stroke="#F2B30D" />
                <path
                  d="M14.6667 6.5L8.25004 12.9167L5.33337 10"
                  stroke="#F2B30D"
                  stroke-width={2}
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>
            <p className="flex-grow-0 flex-shrink-0 text-sm text-left capitalize text-[#656054]">
              New
            </p>
          </div>
          {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis. */}
          <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-3">
            <div className="flex justify-center items-center flex-grow-0 flex-shrink-0 relative">
              <div className="flex-grow-0 flex-shrink-0 w-5 h-5 relative overflow-hidden rounded-md bg-white border border-[#d0d5dd]" />
            </div>
            <p className="flex-grow-0 flex-shrink-0 text-sm text-left capitalize text-[#656054]">
              Used
            </p>
          </div>
          {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis. */}
          <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-3">
            <div className="flex justify-center items-center flex-grow-0 flex-shrink-0 relative">
              <div className="flex-grow-0 flex-shrink-0 w-5 h-5 relative overflow-hidden rounded-md bg-white border border-[#d0d5dd]" />
            </div>
            <p className="flex-grow-0 flex-shrink-0 text-sm text-left capitalize text-[#656054]">
              Open Box
            </p>
          </div>
        </div>
      </div>
      {/* Group the related elements in a layout container. It arranges children vertically, clips overflowing content, applies responsive visibility or layout. */}
      <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden">
        {/* Group the related elements in a layout container. It arranges children with flexbox, spaces children across the available width, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
        <div className="flex justify-between items-center self-stretch flex-grow-0 flex-shrink-0 h-10 relative overflow-hidden bg-white">
          <p className="flex-grow-0 flex-shrink-0 text-base font-medium text-left capitalize text-[#191200]">
            Seller Review
          </p>
          {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
          <svg
            width={16}
            height={16}
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="flex-grow-0 flex-shrink-0 w-4 h-4 relative"
            preserveAspectRatio="xMidYMid meet"
          >
            <path
              d="M4 6L8 10L12 6"
              stroke="#101828"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
        <p className="flex-grow-0 flex-shrink-0 text-sm text-left capitalize text-[#656054]">
          More than 3 stars
        </p>
      </div>
    </div>
  </div>
  <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 gap-2.5">
    <div className="flex justify-center items-center self-stretch flex-grow-0 flex-shrink-0 h-10 px-2 rounded-[100px] bg-[#ffc019]">
      <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-2">
        <p className="flex-grow-0 flex-shrink-0 text-xs font-medium text-left uppercase text-[#191200]">
          Apply Filters
        </p>
      </div>
    </div>
    <div className="flex justify-center items-center self-stretch flex-grow-0 flex-shrink-0 h-10 px-2 rounded-[100px]">
      <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5">
        <p className="flex-grow-0 flex-shrink-0 text-xs font-medium text-left uppercase text-[#6b510b]">
          Reset to default
        </p>
      </div>
    </div>
  </div>
</div>
    </div>
  )
}

// Export Sidebar as the default value of this module.
export default Sidebar

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - HARDCODED FILTERS
// ------------------------------------------------------------
// The brand options are fixed to phone manufacturers even for other
// categories.
//
// ISSUE 2 - FILTERS DISCONNECTED
// ------------------------------------------------------------
// Sidebar dropdown selections are not connected to the category product query.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
