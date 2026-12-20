// Purpose. Displays the exchange step of the ad form.
import React from 'react'
// Import Location from ../Navbar/Location so this file can reuse that local module.
import Location from '../Navbar/Location'


// Define the AdExchange React component with incoming props {closeModal,handleNextStep,handlePrevStep, setFormData, formData }. It returns the interface rendered by its caller.
const AdExchange = ({closeModal,handleNextStep,handlePrevStep, setFormData, formData }) => {

  // The controls read shared formData and merge changes through setFormData.
  // Navigation and close callbacks are passed in by the step owner.
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden">
    <div className="bg-black opacity-50 absolute inset-0 backdrop-blur-sm"></div>
    <div className="switch_view w-[40%] max-w-[1512px] h-[90%] relative">
      {/* Group the related elements in a layout container. It arranges children vertically, uses rounded corners. */}
      <div className="flex flex-col h-full overflow-y-auto rounded-xl bg-white">
        {/* Group the related elements in a layout container. It arranges children with flexbox, spaces children across the available width, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
        <div className="flex justify-between items-center self-stretch flex-grow-0 flex-shrink-0 h-20 relative overflow-hidden px-10 py-4 bg-white border-t-0 border-r-0 border-b border-l-0 border-[#e8e7e6]">
        <p className="flex-grow-0 flex-shrink-0 text-2xl text-left capitalize text-[#191200]">
          Place Ad
        </p>
        <div
          onClick={closeModal}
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
      {/* Group the related elements in a layout container. It arranges children vertically, clips overflowing content, applies responsive visibility or layout. */}
      <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 overflow-hidden gap-2.5 p-10 bg-white">
        {/* Group the related elements in a layout container. It arranges children vertically, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
        <div className="flex flex-col justify-center items-center self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-10 p-2">
          <p className="flex-grow-0 flex-shrink-0 text-xs text-left capitalize text-[#95928a]">
            Step 3 of 3
          </p>
          {/* Group the related elements in a layout container. It arranges children vertically, aligns items on the cross axis. */}
          <div className="flex flex-col justify-center items-center flex-grow-0 flex-shrink-0 relative gap-2.5">
            <p className="flex-grow-0 flex-shrink-0 text-left capitalize">
              <span className="flex-grow-0 flex-shrink-0 text-xl font-medium text-left capitalize text-[#191200]">
                Accepting Exchange Offers?{" "}
              </span>
              <span className="flex-grow-0 flex-shrink-0 text-xs text-left capitalize text-[#656054]">
                [OPTIONAL]
              </span>
            </p>
            <p className="flex-grow-0 flex-shrink-0 text-sm text-left capitalize text-[#656054]">
              Are you open to accept exchange offer for your ad?
            </p>
            </div>
            {/* Group the related elements in a layout container. It arranges children vertically, clips overflowing content, applies responsive visibility or layout. */}
            <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0  overflow-hidden gap-10 px-2.5 py-6">
            <div className="flex justify-start items-start flex-grow-0 flex-shrink-0 relative gap-2">
              <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative overflow-hidden rounded-xl">
              {/* Render the label describing the associated form control. */}
              <label className="relative inline-flex items-center mr-5 cursor-pointer">
                {/* Render the input control with input type "checkbox" with a change handler. */}
                <input 
                  type="checkbox" 
                  className="sr-only peer" 
                  checked={formData.exchange}
                  onChange={(e) => setFormData({...formData,exchange:e.target.checked})}
                  required
                  />
                 <div className="w-11 h-6 bg-gray-200 rounded-full peer dark:bg-gray-700 peer-focus:ring-4 peer-focus:ring-green-300 dark:peer-focus:ring-green-800 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-green-600"></div>
                  </label>
              </div>
              <p className="flex-grow-0 flex-shrink-0 text-sm text-left capitalize text-[#191200]">
                Allow exchange offers
              </p>
            </div>
            <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 gap-2.5 rounded-[10px]">
<div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative gap-2.5">
  <p className="flex-grow-0 flex-shrink-0 text-sm text-left capitalize text-[#171000]">
    Exchange requirements
  </p>
  <div className="input-container_m">
                  {/* Render the input control with input type "text" and bind its value to {formData.subCategory} with a change handler. */}
                  <input 
                  className="input-field_m" 
                  id="AdDescription" 
                  type="text" 
                  required
                  value={formData.subCategory}
                  onChange={(e) => setFormData({...formData,subCategory:e.target.value})}
                  placeholder="Type Something..."/>
                </div>
              </div>
              </div>
              </div>
              </div>
            {/* Group the related elements in a layout container. It arranges children with flexbox, spaces children across the available width, clips overflowing content, applies responsive visibility or layout. */}
            <div 
          className="flex justify-between items-start self-stretch flex-grow-0 flex-shrink-0 h-10 overflow-hidden px-2.5">
            {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, uses rounded corners. */}
            <div onClick={handlePrevStep}
            className="flex justify-start items-center flex-grow-0 flex-shrink-0 h-10 relative px-2 rounded-[100px] bg-white border border-[#e8e7e6] cursor-pointer">
              {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
              <svg
                width={16}
                height={17}
                viewBox="0 0 16 17"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="flex-grow-0 flex-shrink-0 w-4 h-4 relative"
                preserveAspectRatio="none"
              >
                <path
                  d="M10 12.5L6 8.5L10 4.5"
                  stroke="#8C6A0E"
                  stroke-width="1.33333"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              <div 
              className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-2">
                <p className="flex-grow-0 flex-shrink-0 text-xs font-medium text-left uppercase text-[#6b510b]">
                  Prev Step
                </p>
              </div>
            </div>
            {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, uses rounded corners. */}
            <div 
            onClick={handleNextStep}
            className="flex justify-start items-center flex-grow-0 flex-shrink-0 h-10 relative px-2 rounded-[100px] bg-[#ffc019] cursor-pointer">
              <div onClick={handleNextStep}
              className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-2">
                <p className="flex-grow-0 flex-shrink-0 text-xs font-medium text-left uppercase text-[#191200]">
                  Place Ad
                </p>
              </div>
              {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
              <svg
                width={16}
                height={17}
                viewBox="0 0 16 17"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="flex-grow-0 flex-shrink-0 w-4 h-4 relative"
                preserveAspectRatio="none"
              >
                <path
                  d="M6 12.5L10 8.5L6 4.5"
                  stroke="#191200"
                  stroke-width="1.33333"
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

// Export AdExchange as the default value of this module.
export default AdExchange

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - LOCATION NOT SAVED
// ------------------------------------------------------------
// Location keeps its selection locally and is not bound to formData. AdIndex
// submits fixed Islamabad.
//
// ISSUE 2 - FINAL STEP VALIDATION
// ------------------------------------------------------------
// Subcategory is free text and the final button invokes submission without
// checking all required fields or upload status.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
