// Purpose. Renders the primary promotional hero panel.
"use client"

// Import React components and hooks for rendering and state.
import React, { useEffect } from "react";
// Import Axios for making HTTP requests.
import axios from 'axios';

// Props control headline, title, copy, and image.
const Hero1 = ({ hero1Headline,hero1Title,hero1Content,hero1Image }) => {



    // The JSX positions the text and artwork in the main banner.
    return (
<div className="hero1Component flex justify-start items-center flex-grow-0 flex-shrink-0 relative w-[825px] h-[400px] overflow-hidden gap-5 p-10 rounded-[20px] bg-[#ffd565]">
  {/* Group the related elements in a layout container. It arranges children vertically, spaces children across the available width. */}
  <div className="hero1button flex flex-col justify-between items-start self-stretch flex-grow-0 flex-shrink-0  w-[360px]">
    <div className="hero1content flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative gap-5">
      <p className="flex-grow-0 flex-shrink-0 text-[10px] text-left uppercase text-[#191200]">
        {hero1Headline}
      </p>
      <p className="self-stretch flex-grow-0 flex-shrink-0  text-[34px] text-left capitalize text-[#191200]">
        {hero1Title}
      </p>
      <p className="self-stretch flex-grow-0 flex-shrink-0  text-base text-left capitalize text-[#474133]">
        {hero1Content}
      </p>
    </div>
    <div className="hero1button flex justify-start items-center flex-grow-0 flex-shrink-0 h-10 px-2 rounded-[100px] bg-white">
  <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-2 cursor-pointer">
    <p className="flex-grow-0 flex-shrink-0 text-xs font-medium text-left uppercase text-[#191200]">
      browse now
    </p>
  </div>
</div>
  </div>
  <div className="hero-image flex-grow h-[400px] relative">
    {/* Display the image from {hero1Image}. */}
    <img
      src={hero1Image}
      className="w-[365px] h-[325px] absolute left-[19px] top-[74px] object-cover"
    />
  </div>
</div>
    );
}

// Export Hero1 as the default value of this module.
export default Hero1;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - IMAGE ALT TEXT
// ------------------------------------------------------------
// hero1Image lacks alt text.
//
// ISSUE 2 - UNUSED IMPORTS
// ------------------------------------------------------------
// Axios and useEffect are imported although this component has no API call or
// effect.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
