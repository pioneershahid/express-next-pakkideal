// Purpose. Holds standalone mobile-footer mockup markup.
// The top-level JSX sketches the footer layout without exporting a component.
import Links from "./Links";
// Import Subscription from ./Subscription so this file can reuse that local module.
import Subscription from "./Subscription";

// Imports reference the link and subscription sections.
<div className="flex flex-col justify-center items-start flex-grow-0 flex-shrink-0 w-[393px] overflow-hidden gap-10 p-10 bg-neutral-50 border-t border-r-0 border-b-0 border-l-0 border-[#e8e7e6]">
  <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 gap-10">
    <div className="flex flex-col justify-start items-start flex-grow-0 flex-shrink-0 w-[222px] relative gap-4">
      <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative overflow-hidden gap-2.5">
        <p className="flex-grow-0 flex-shrink-0 text-[34px] text-left capitalize">
          <span className="flex-grow-0 flex-shrink-0 text-[34px] font-medium text-left capitalize text-[#e8af17]">
            Deal
          </span>
          <span className="flex-grow-0 flex-shrink-0 text-[34px] text-left capitalize text-[#474133]">
            {" "}
            Pakki
          </span>
        </p>
      </div>
      {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
      <div className="flex justify-start items-center self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-4">
      {/* Render a link to "https://www.instagram.com/deal.pakki/". */}
      <a  href="https://www.instagram.com/deal.pakki/"
          target="_blank"
          >
        {/* Display the image from "/instagram.svg". */}
        <img 
        className = "cursor-pointer"
        src="/instagram.svg"></img>
        </a>
        {/* Render a link to "https://www.facebook.com/deal.pakki/". */}
        <a  href="https://www.facebook.com/deal.pakki/"
          target="_blank"
          >
        {/* Display the image from "/facebook.svg". */}
        <img 
        className = "cursor-pointer"
        src="/facebook.svg"></img>
        </a>
          {/* Render a link to "https://www.instagram.com/deal.pakki/". */}
          <a  href="https://www.instagram.com/deal.pakki/"
          target="_blank"
          >
        {/* Display the image from "/instagram.svg". */}
        <img 
        className = "cursor-pointer"
        src="/instagram.svg"></img>
        </a>
      </div>
      <p className="flex-grow-0 flex-shrink-0 text-[10px] text-left capitalize text-[#656054]">
        © Deal Pakki Marketplace Ltd. 2023
      </p>
    </div>
    {/* Render the reusable Links component. */}
    <Links />
    {/* Render the reusable Subscription component. */}
    <Subscription />
  </div>
</div>

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - UNUSED MOCKUP
// ------------------------------------------------------------
// Standalone footer JSX has no exported component. The active footer is
// index.tsx.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
