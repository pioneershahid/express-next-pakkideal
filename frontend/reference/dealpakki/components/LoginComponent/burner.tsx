// Purpose. Provides an alternate login loading view.
const LoginLoading = ({ loading }) => {
  // Only run this branch when !loading evaluates to true.
  if (!loading) {
    // Return null to the caller.
    return null;
  }

    // Return the JSX tree that React renders for this component.
    return (
    <div>
    <div className="fixed top-0 left-0 z-50 w-screen h-screen flex items-center justify-center">
      {/* Group the related elements in a layout container. It arranges children vertically, aligns items on the cross axis, uses rounded corners. */}
      <div className="bg-white border py-2 px-5 rounded-lg flex items-center flex-col">
        <div className="loader-dots block relative w-20 h-5 mt-2">
          <div className="absolute top-0 mt-1 w-3 h-3 rounded-full bg-green-500"></div>
          <div className="absolute top-0 mt-1 w-3 h-3 rounded-full bg-green-500"></div>
          <div className="absolute top-0 mt-1 w-3 h-3 rounded-full bg-green-500"></div>
          <div className="absolute top-0 mt-1 w-3 h-3 rounded-full bg-green-500"></div>
        </div>
        <div className="text-gray-500 text-xs font-medium mt-2 text-center">
          Logging in...
        </div>
      </div>
      </div>
    </div>
    )
};

// LoginLoading uses the loading prop to decide when to render the loading markup.
export default LoginLoading;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - ALTERNATE LOADING UI
// ------------------------------------------------------------
// LoginLoading exports a conditional loading overlay, but LoginModal does
// not import or render it. The active sign-in flow therefore does not use this
// existing pending-state UI.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
