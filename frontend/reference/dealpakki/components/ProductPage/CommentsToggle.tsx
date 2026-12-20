// Purpose. Switches between details and comments.
import { useState } from 'react';
// Import React components and hooks for rendering and state.
import React from 'react';
// Import AdDetails from ./AdDetails so this file can reuse that local module.
import AdDetails from './AdDetails';
// Import CommentsSection from ./CommentSection so this file can reuse that local module.
import CommentsSection from './CommentSection';

// Define the CommentsToggle React component with incoming props { Brand, Condition, Description }. It returns the interface rendered by its caller.
const CommentsToggle = ({
  Brand,
  Condition,
  Description
}) => {
  // State records the active tab.
  const [selectedOption, setSelectedOption] = useState('details');

  // Define the option click event handler receiving option. Its body performs the action when the event occurs.
  const handleOptionClick = (option) => {
    // Call setSelectedOption to update selected option state.
    setSelectedOption(option);
  };

  // The click handler changes the tab, and the conditional JSX chooses the corresponding child view.
  return (
    <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 gap-8 p-4 rounded-[20px] border border-[#e8e7e6]">
      {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
      <div className="flex justify-start items-center self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-6">
        <div
          className={`flex justify-start items-center flex-grow-0 flex-shrink-0 h-8 px-1.5 rounded-[100px] cursor-pointer ${
            selectedOption === 'details' ? 'bg-[#ffc019]' : ''
          }`}
          onClick={() => handleOptionClick('details')}
        >
          <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-2">
            <p className="flex-grow-0 flex-shrink-0 text-xs text-left capitalize text-[#191200]">
              Details
            </p>
          </div>
        </div>
        <div
          className={`flex-grow-0 flex-shrink-0 w-[152px] h-8 relative ${
            selectedOption === 'comments' ? 'left-[0px]' : ''
          }`}
        >
          <div
            className={`flex justify-start items-center h-8 px-1.5 rounded-[100px] cursor-pointer ${
              selectedOption === 'comments' ? 'bg-[#ffc019]' : 'bg-white'
            }`}
            onClick={() => handleOptionClick('comments')}
          >
            <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-2">
              <p className="flex-grow-0 flex-shrink-0 text-xs text-left capitalize text-[#6b510b]">
                Comments And Offers
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Render Detail or Comment component based on selectedOption */}
      {selectedOption === 'details' && <AdDetails Brand={Brand} Condition={Condition} Description={Description}      />}
      {/* Render this section only when the condition before && is truthy. */}
      {selectedOption === 'comments' && <CommentsSection />}
    </div>
  );
};

// Export CommentsToggle as the default value of this module.
export default CommentsToggle;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - MISSING PRODUCT CONTEXT
// ------------------------------------------------------------
// The comment component does not receive a product ID or actual discussion
// records.
//
// ISSUE 2 - TAB ACCESSIBILITY
// ------------------------------------------------------------
// Provide selected-state semantics and keyboard interaction for details and
// comments tabs.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
