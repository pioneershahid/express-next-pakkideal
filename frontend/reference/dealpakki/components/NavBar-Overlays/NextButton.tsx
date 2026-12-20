// Purpose. Provides a next-step button for the ad workflow.
import React from 'react'

// Define the NextButton React component with incoming props {step,setStep}. It returns the interface rendered by its caller.
const NextButton = ({step,setStep}) => {
    // The handler uses the step and setter props to advance the active step.
    const handleNextStep = () => {
        // Only run this branch when step < 2 evaluates to true.
        if (step < 2) {
          // Call setStep to update step state.
          setStep(2);
        }
      };
  // The JSX defines the button and icon.
  return (
    <div
    onClick={handleNextStep}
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
        </div>
  )
}

// Export NextButton as the default value of this module.
export default NextButton

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - ONLY ADVANCES TO STEP TWO
// ------------------------------------------------------------
// handleNextStep always calls setStep(2) when step is below two. It cannot
// advance a three-step flow from step two to three.
//
// ISSUE 2 - CLICKABLE DIV
// ------------------------------------------------------------
// The visual control lacks ordinary button keyboard and disabled semantics.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
