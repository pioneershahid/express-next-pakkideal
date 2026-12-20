// Purpose. Shows promotional copy and artwork for the selected category.
import React from 'react'

// Props supply the text, image, and background class.
const Hero = ({heroTitle,heroHeadline,heroContent,heroImage,bgColorClass}) => {
  // The JSX separates the title and supporting copy from the image.
  return (
      <div className="flex flex-col justify-start items-start flex-grow w-[1130px] h-[400px] overflow-hidden bg-transparent">
    {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, clips overflowing content, uses rounded corners, applies responsive visibility or layout. */}
    <div className={`flex justify-betweem items-center self-stretch flex-grow-0 flex-shrink-0  overflow-hidden px-10 py-[27.932960510253906px] rounded-r-[20px] ${bgColorClass}`}>
  {/* Group the related elements in a layout container. It arranges children vertically, spaces children across the available width. */}
  <div className="flex flex-col justify-between items-start self-stretch flex-grow-0 flex-shrink-0 w-[484px]">
    <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative gap-[13.966480255126953px]">
      <p className="flex-grow-0 flex-shrink-0 text-[6.983240127563477px] text-left uppercase text-white">
        {heroTitle}
      </p>
      <p className="self-stretch flex-grow-0 flex-shrink-0 w-[484px] text-[34px] text-left capitalize text-white">
       {heroHeadline}
      </p>
      <p className="self-stretch flex-grow-0 flex-shrink-0 w-[484px] text-[11.173184394836426px] text-left capitalize text-white">
        {heroContent}
      </p>
    </div>
    <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 h-[27.93px] px-[5.586592197418213px] rounded-[69.83px] bg-white">
      <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-[6.983240127563477px] px-[5.586592197418213px]">
        <p className="flex-grow-0 flex-shrink-0 text-[8.379888534545898px] font-medium text-left uppercase text-[#191200]">
          Browse All Products
        </p>
      </div>
    </div>
  </div>
  <div className="flex flex-col justify-start items-center self-stretch flex-grow-0 flex-shrink-0 w-[800px] h-[200px] relative gap-2.5 px-[109px]">
    {/* Display the image from {heroImage}. */}
    <img
      src={heroImage}
      className="flex-grow-0 flex-shrink-0 w-[354px] h-[223px] object-cover"
    />
  </div>
</div>
</div>
  )
}

// Export Hero as the default value of this module.
export default Hero;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - IMAGE ACCESSIBILITY
// ------------------------------------------------------------
// heroImage has no alt text. Supply a description if the artwork conveys
// information or mark it decorative.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
