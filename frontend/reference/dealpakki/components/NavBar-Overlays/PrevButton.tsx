// Purpose. Provides a previous-step button for the ad workflow.
import React from 'react'

// Define the PrevButton React component with incoming props step, setStep. It returns the interface rendered by its caller.
const PrevButton = (step,setStep) => {

    // React supplies component props as a single object.
    const handlePrevStep = () => {
        // Only run this branch when step > 1 evaluates to true.
        if (step > 1) {
          // The handler is intended to decrement the step.
          // The component currently declares step and setStep as separate parameters.
          setStep(step - 1);
        }
      };

  // Return the JSX tree that React renders for this component.
  return (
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
  )
}

// Export PrevButton as the default value of this module.
export default PrevButton

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - INCORRECT PROPS SIGNATURE
// ------------------------------------------------------------
// PrevButton receives step and setStep as separate parameters, but React
// supplies one props object. The comparison and setter cannot work as
// intended.
//
// ISSUE 2 - CLICKABLE DIV
// ------------------------------------------------------------
// The previous control needs keyboard activation and disabled semantics at the
// first step.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
