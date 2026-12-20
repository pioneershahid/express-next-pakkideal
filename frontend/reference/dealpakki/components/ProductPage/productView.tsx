// Purpose. Composes the listing detail screen from product props.

import React from 'react'
// Import CommentsToggle from ./CommentsToggle so this file can reuse that local module.
import CommentsToggle from './CommentsToggle';
// Import AdSide from ./AdSide so this file can reuse that local module.
import AdSide from './AdSide';
// Import AdPreview from ./AdPreview so this file can reuse that local module.
import AdPreview from './AdPreview';
// Import AdSideM from ./AdSideM so this file can reuse that local module.
import AdSideM from './AdSideM';

// Define the ProductView React component with incoming props { AdTitle, AdLocation, AdPrice, UserName, UserReviews, AdImage, AdViews, TopBid, Brand, Condition, AdDescri.... It returns the interface rendered by its caller.
const ProductView = ({
  AdTitle,
  AdLocation,
  AdPrice,
  UserName,
  UserReviews,
  AdImage,
  AdViews,
  TopBid,
  Brand,
  Condition,
  AdDescription,
  userProfilePicture
}
) => {
  // Disabled sample image array used during development. Product image data is supplied by the active product details flow.
  // const images = [
  //   "/bed1.jpeg",
  //   "/bed2.jpeg",
  //   "/bed3.jpeg",
  // ];
  // The component passes image data to the preview and distributes listing fields to the detail and responsive sidebar components.
  return (
    <div className="flex items-start flex-grow-0 flex-shrink-0" >
  <div className="adimage_switch flex flex-col justify-start items-start flex-grow-0 flex-shrink-0  gap-8 px-2.5 pt-6 pb-8 pl-6">
    <div className="adimage_mobile flex flex-col justify-center self-stretch flex-grow-0 flex-shrink-0 relative gap-4">
{/* Render the reusable AdPreview component with images props. */}
<AdPreview images={AdImage}/>
        </div>
        <div className='adside_mobile'>
        {/* Render the reusable AdSideM component with AdTitle, AdLocation, AdPrice, UserName, UserReviews, AdViews, TopBid, userProfilePicture props. */}
        <AdSideM AdTitle={AdTitle} AdLocation={AdLocation} AdPrice={AdPrice} UserName={UserName} UserReviews={UserReviews}  AdViews={AdViews} TopBid={TopBid} userProfilePicture={userProfilePicture}/>
        </div>
        <div className='toggle_component'>
      {/* Render the reusable CommentsToggle component with Brand, Condition, Description props. */}
      <CommentsToggle Brand={Brand} Condition={Condition} Description={AdDescription} />
      </div>
      </div>
      <div className='adside'>
      {/* Render the reusable AdSide component with AdTitle, AdLocation, AdPrice, UserName, UserReviews, AdViews, TopBid, userProfilePicture props. */}
      <AdSide AdTitle={AdTitle} AdLocation={AdLocation} AdPrice={AdPrice} UserName={UserName} UserReviews={UserReviews}  AdViews={AdViews} TopBid={TopBid} userProfilePicture={userProfilePicture}/>
      </div>
</div>
  )
}

// Export ProductView as the default value of this module.
export default ProductView;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - DUPLICATE RESPONSIVE SIDEBARS
// ------------------------------------------------------------
// Both desktop and mobile sidebars receive the same props. Future interactive
// bid/contact state must be shared consistently.
//
// ISSUE 2 - PRODUCT ID NOT PASSED TO COMMENTS
// ------------------------------------------------------------
// CommentsToggle receives presentation data without product identity, so it
// cannot load the correct discussion.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
