// Purpose. Displays a reusable sign-in button.
import React from 'react'

// Props provide the text, icon, and signIn callback.
const LoginButton = ({Text,svgIcon,signIn}) => {
  // The button JSX passes click events to that callback.
  return (
    <div className="flex justify-center items-center self-stretch flex-grow-0 flex-shrink-0 h-10 relative gap-3.5 px-2 rounded-[100px] border border-[#e8e7e6] cursor-pointer"
    onClick={signIn}>
      {svgIcon}
    <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 pr-3.5">
      <p className="flex-grow-0 flex-shrink-0 text-xs font-medium text-left uppercase text-[#6b510b]">
        {Text}
      </p>
    </div>
  </div>
  )
}

// Export LoginButton as the default value of this module.
export default LoginButton

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - CLICK CONTROL SEMANTICS
// ------------------------------------------------------------
// Ensure the signIn action is keyboard-operable and exposed as a button.
//
// ISSUE 2 - PENDING STATE
// ------------------------------------------------------------
// No disabled or pending prop is accepted, so repeated clicks may start
// overlapping login attempts.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
