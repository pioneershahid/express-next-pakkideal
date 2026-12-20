// Purpose. Renders an icon button for navigation.
// Props choose the image and click callback.
const Buttons = ({ svgPath, onClick = () => {} }) => {
  // Return the JSX tree that React renders for this component.
  return (
    <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 h-10 px-2 rounded-[100px] bg-white border border-[#e8e7e6] cursor-pointer"
    onClick={onClick}>
      <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-0.5">
        {/* Display the image from {svgPath} with alternative text. */}
        <img
          src={svgPath}
          alt="SVG icon"
          className="flex-grow-0 flex-shrink-0 w-5 h-5 relative"
        />
      </div>
    </div>
  );
};

// The default callback allows a button to render without a parent action.
export default Buttons;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - GENERIC ACCESSIBLE NAME
// ------------------------------------------------------------
// All icons use the alt text SVG icon rather than a meaningful action label.
//
// ISSUE 2 - DEFAULT ACTION
// ------------------------------------------------------------
// An empty callback can make a control appear interactive without performing
// any action.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
