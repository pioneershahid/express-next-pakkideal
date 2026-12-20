// Purpose. Displays the initial listing details form.

import React from 'react';
// Import React components and hooks for rendering and state.
import { useRef } from 'react';
// Import AdImage from ./AdImage so this file can reuse that local module.
import AdImage from './AdImage';
// Import React components and hooks for rendering and state.
import { useState, useEffect } from 'react';

// Define the AdModal React component with incoming props { closeModal, handleNextStep, setFormData, formData }. It returns the interface rendered by its caller.
const AdModal = ({ closeModal, handleNextStep, setFormData, formData }) => {

  // The form ref connects the controls to the form element.
  const formRef = useRef(null); // Create a ref for the form

  // handleSubmit prevents default browser submission and advances the workflow.
  const handleSubmit = (e) => {
    // Call e.preventDefault to perform this operation.
    e.preventDefault(); // Prevent the default form submission

    // Check the form's validity
    if (formRef.current.checkValidity()) {
      // Proceed to the next step if the form is valid
      handleNextStep();
    } else {
      // You can handle validation errors here, display messages, etc.
      // For example:
      // Input handlers update fields in parent state.
      alert('Please fill in all required fields.');
    }
  }

  // Return the JSX tree that React renders for this component.
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden">
      <div className="bg-black opacity-50 absolute inset-0 backdrop-blur-sm"></div>
      <div className="switch_view">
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
        <div className="flex flex-col justify-start items-center self-stretch flex-grow-0 flex-shrink-0 overflow-hidden gap-2.5 p-10 bg-white">
          {/* Group the form fields for submission through the supplied submit handler. */}
          <form ref={formRef} onSubmit={handleSubmit} noValidate>
          {/* Group the related elements in a layout container. It arranges children vertically, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
          <div className="flex flex-col justify-center items-center self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-10 p-2">
            <p className="flex-grow-0 flex-shrink-0 text-xs text-left capitalize text-[#95928a]">
              Step 1 of 3
            </p>
            <p className="flex-grow-0 flex-shrink-0 text-xl font-medium text-left capitalize text-[#191200]">
              Basic Info
            </p>
            <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 gap-6">
              {/* Group the related elements in a layout container. It arranges children vertically, uses rounded corners. */}
              <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 gap-2.5 px-2.5 rounded-[10px]">
                <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative gap-2.5">
                  <p className="flex-grow-0 flex-shrink-0 text-sm text-left capitalize text-[#171000]">
                    Title
                  </p>
                  <div className="input-container">
                  {/* Render the input control with input type "text" and bind its value to {formData.title} with a change handler. */}
                  <input
                  className="input-field pl-4"
                  type="text"
                  id="AdTitle"
                  placeholder="Write a title for your ad"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({...formData,title:e.target.value})}
                  />
              </div>
                </div>
                <div className="flex justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative gap-2.5 px-1">
                  <p className="flex-grow w-[488px] text-[10px] text-left capitalize text-[#b8b6b0]">
                    To increase your ad&apos;s impressions write a title completely resonating with your
                    product
                  </p>
                </div>
              </div>
              <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 gap-2.5 px-2.5 rounded-[10px]">
                <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative gap-2.5 p-px">
                  <p className="flex-grow-0 flex-shrink-0 text-sm text-left capitalize text-[#171000]">
                    Category
                  </p>
                  <div className="flex justify-between items-center self-stretch flex-grow-0 flex-shrink-0 h-10 rounded-[100px] bg-white border border-[#e8e7e6] cursor-pointer">
    <div className="flex justify-between items-center self-stretch flex-grow relative px-[15px] py-2.5 rounded-tr-[100px] rounded-br-[100px] cursor-pointer">
      <p className="flex-grow-0 flex-shrink-0 w-[430px] text-xs text-left capitalize text-[#b8b6b0]">
        {/* Render the select control and bind its value to {formData.mainCategory} with a change handler. */}
        <select 
        
        className="custom-select w-full outline-none" /* Add your existing classes here */
        value={formData.mainCategory}
        onChange={(e) => setFormData({...formData,mainCategory:e.target.value})}
        >
          <option value="select">Select</option>
          <option value="Mobile Phones">Mobile Phones</option>
          <option value="Electronics">Electronics</option>
          <option value="Appliances">Appliances</option>
          <option value="Health And Personal Care">Health And Personal Care</option>
          <option value="Toys">Toys</option>
          <option value="Automobiles">Automobiles</option>
        </select>
      </p>
    </div>
  </div>
                </div>
              </div>
              <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 gap-2.5 px-2.5 rounded-[10px]">
                <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative gap-2.5">
                  <p className="flex-grow-0 flex-shrink-0 text-sm text-left capitalize text-[#171000]">
                    Asking price
                  </p>
                  <div className="input-container">
              {/* Render the input control with input type "number" and bind its value to {formData.price} with a change handler. */}
              <input className="input-field pl-4" 
              id="AdPrice"
              type="number" 
              placeholder="Set Asking Price for your Ad"
              required
              value={formData.price}
              onChange={(e) => setFormData({...formData,price:e.target.value})}
              />
              </div>
                </div>
              </div>
              <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 gap-2.5 px-2.5 rounded-[10px]">
                <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative gap-2.5">
                  <p className="flex-grow-0 flex-shrink-0 text-sm text-left capitalize text-[#171000]">
                    Product Details
                  </p>
                  <div className="input-container_m">
                  {/* Render the input control with input type "text" and bind its value to {formData.description} with a change handler. */}
                  <input className="input-field_m"
                  id="AdDescription" 
                  type="text" 
                  placeholder="Product Description"
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({...formData,description:e.target.value})}
                  />
                </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end items-center self-stretch flex-grow-0 flex-shrink-0 h-10 overflow-hidden gap-2.5 px-2.5">
            {/* Render a clickable button with type 'submit'. It arranges children with flexbox, aligns items on the cross axis, uses rounded corners. */}
            <button type='submit'
          className="flex justify-start items-center flex-grow-0 flex-shrink-0 h-10 relative px-2 rounded-[100px] bg-[#ffc019] cursor-pointer"
        >
                
                <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-2">
                  <p className="flex-grow-0 flex-shrink-0 text-xs font-medium text-left uppercase text-[#191200]">
                    Next Step
                  </p>
                </div>
                {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
                <svg
                  width={16}
                  height={16}
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="flex-grow-0 flex-shrink-0 w-4 h-4 relative"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M6 12L10 8L6 4"
                    stroke="#191200"
                    strokeWidth="1.33333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </form>
        </div>
      </div>
    </div>
    </div>
  )
}

// Export AdModal as the default value of this module.
export default AdModal;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - CATEGORY CONTRACT
// ------------------------------------------------------------
// Hardcoded category values can differ from database names used for browsing.
//
// ISSUE 2 - PRICE VALIDATION
// ------------------------------------------------------------
// The number field stores a string. Validate a finite nonnegative price and
// all fields again before the final API request.
//
// ISSUE 3 - FORM REFERENCE
// ------------------------------------------------------------
// handleSubmit assumes formRef.current exists before checkValidity.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
