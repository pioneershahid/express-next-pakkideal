// Purpose. Displays the mobile listing sidebar.
import React from 'react'

// Define the AdSideM React component with incoming props { AdTitle, AdPrice, UserName, AdViews, AdLocation, UserReviews, TopBid, userProfilePicture }. It returns the interface rendered by its caller.
const AdSideM = ({
    AdTitle,
    AdPrice,
    UserName,
    AdViews,
    AdLocation,
    UserReviews,
    TopBid,
    userProfilePicture
}) => {
  // The props and JSX present the listing summary, seller information, and actions in the mobile layout.
  return (
    <div className="mobile_productPage flex flex-col justify-center items-center self-stretch flex-grow-0 flex-shrink-0 gap-6 px-3 py-4 rounded-2xl border border-[#e8e7e6]">
    <div className="flex justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative gap-6">
      <p className="flex-grow w-[221px] text-lg text-left text-[#191200]">
        {AdTitle}
      </p>
      <div className="flex flex-col justify-center items-start flex-grow-0 flex-shrink-0 relative gap-1">
        <p className="flex-grow-0 flex-shrink-0 text-xl font-bold text-left capitalize text-[#191200]">
          Rs {AdPrice}
        </p>
        <div className="flex justify-start items-end self-stretch flex-grow-0 flex-shrink-0 relative gap-1">
          <p className="flex-grow-0 flex-shrink-0 text-xs text-left capitalize text-[#95928a]">
            best bid
          </p>
          <p className="flex-grow-0 flex-shrink-0 text-xs text-left capitalize text-[#95928a]">
            Rs {TopBid}
          </p>
        </div>
      </div>
    </div>
    <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 gap-2">
      {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
      <div className="flex justify-start items-center self-stretch flex-grow-0 flex-shrink-0 overflow-hidden gap-1.5">
        {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis. */}
        <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-1.5">
          <div className="flex-grow-0 flex-shrink-0 w-[18px] h-[19.67px]">
            <div className="w-[18px] h-[18px] absolute left-0 top-0 overflow-hidden rounded-[66.67px]" />
            <div className="flex justify-between items-center w-[6.67px] h-[6.67px] absolute left-[11.33px] top-[13px] p-[1.3333607912063599px] rounded-[66.67px] bg-[#328c0e]">
              {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
              <svg
                width={5}
                height={5}
                viewBox="0 0 5 5"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="flex-grow-0 flex-shrink-0 w-1 h-1 relative"
                preserveAspectRatio="xMidYMid meet"
              >
                <g clip-path="url(#clip0_209_74187)">
                  <path
                    d="M3.99973 1.675L2.16636 3.50837L1.33301 2.67502"
                    stroke="white"
                    stroke-width="0.50001"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_209_74187">
                    <rect
                      width="4.00008"
                      height="4.00008"
                      fill="white"
                      transform="translate(0.666504 0.674988)"
                    />
                  </clipPath>
                </defs>
              </svg>
            </div>
          </div>
          <div className="flex flex-col justify-start items-center flex-grow-0 flex-shrink-0 gap-2.5">
            <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 rounded-[100px]">
              <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5">
                <p className="flex-grow-0 flex-shrink-0 text-xs font-medium text-left capitalize text-[#6b510b]">
                  {UserName}
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
        <div className="flex justify-start items-center self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-0.5">
          {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
          <svg
            width={10}
            height={11}
            viewBox="0 0 10 11"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="flex-grow-0 flex-shrink-0 w-2.5 h-2.5 relative"
            preserveAspectRatio="xMidYMid meet"
          >
            <g clip-path="url(#clip0_209_74191)">
              <path
                d="M5.00016 1.00763L6.28766 3.61596L9.16683 4.0368L7.0835 6.06596L7.57516 8.93263L5.00016 7.57846L2.42516 8.93263L2.91683 6.06596L0.833496 4.0368L3.71266 3.61596L5.00016 1.00763Z"
                fill="#FFC01A"
                stroke="#FFC01A"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </g>
            <defs>
              <clipPath id="clip0_209_74191">
                <rect width={10} height={10} fill="white" transform="translate(0 0.174301)" />
              </clipPath>
            </defs>
          </svg>
          {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
          <svg
            width={10}
            height={11}
            viewBox="0 0 10 11"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="flex-grow-0 flex-shrink-0 w-2.5 h-2.5 relative"
            preserveAspectRatio="xMidYMid meet"
          >
            <g clip-path="url(#clip0_209_74192)">
              <path
                d="M5.00016 1.00763L6.28766 3.61596L9.16683 4.0368L7.0835 6.06596L7.57516 8.93263L5.00016 7.57846L2.42516 8.93263L2.91683 6.06596L0.833496 4.0368L3.71266 3.61596L5.00016 1.00763Z"
                fill="#FFC01A"
                stroke="#FFC01A"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </g>
            <defs>
              <clipPath id="clip0_209_74192">
                <rect width={10} height={10} fill="white" transform="translate(0 0.174301)" />
              </clipPath>
            </defs>
          </svg>
          {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
          <svg
            width={10}
            height={11}
            viewBox="0 0 10 11"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="flex-grow-0 flex-shrink-0 w-2.5 h-2.5 relative"
            preserveAspectRatio="xMidYMid meet"
          >
            <g clip-path="url(#clip0_209_74193)">
              <path
                d="M5.00016 1.00763L6.28766 3.61596L9.16683 4.0368L7.0835 6.06596L7.57516 8.93263L5.00016 7.57846L2.42516 8.93263L2.91683 6.06596L0.833496 4.0368L3.71266 3.61596L5.00016 1.00763Z"
                fill="#FFC01A"
                stroke="#FFC01A"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </g>
            <defs>
              <clipPath id="clip0_209_74193">
                <rect width={10} height={10} fill="white" transform="translate(0 0.174301)" />
              </clipPath>
            </defs>
          </svg>
          {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
          <svg
            width={10}
            height={11}
            viewBox="0 0 10 11"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="flex-grow-0 flex-shrink-0 w-2.5 h-2.5 relative"
            preserveAspectRatio="xMidYMid meet"
          >
            <g clip-path="url(#clip0_209_74194)">
              <path
                d="M5.00016 1.00763L6.28766 3.61596L9.16683 4.0368L7.0835 6.06596L7.57516 8.93263L5.00016 7.57846L2.42516 8.93263L2.91683 6.06596L0.833496 4.0368L3.71266 3.61596L5.00016 1.00763Z"
                fill="#FFC01A"
                stroke="#FFC01A"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </g>
            <defs>
              <clipPath id="clip0_209_74194">
                <rect width={10} height={10} fill="white" transform="translate(0 0.174301)" />
              </clipPath>
            </defs>
          </svg>
          {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
          <svg
            width={10}
            height={11}
            viewBox="0 0 10 11"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="flex-grow-0 flex-shrink-0 w-2.5 h-2.5 relative"
            preserveAspectRatio="xMidYMid meet"
          >
            <g clip-path="url(#clip0_209_74195)">
              <path
                d="M5.00016 1.00763L6.28766 3.61596L9.16683 4.0368L7.0835 6.06596L7.57516 8.93263L5.00016 7.57846L2.42516 8.93263L2.91683 6.06596L0.833496 4.0368L3.71266 3.61596L5.00016 1.00763Z"
                fill="#FFC01A"
                stroke="#FFC01A"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </g>
            <defs>
              <clipPath id="clip0_209_74195">
                <rect width={10} height={10} fill="white" transform="translate(0 0.174301)" />
              </clipPath>
            </defs>
          </svg>
          <p className="flex-grow-0 flex-shrink-0 text-[10px] text-left capitalize text-[#95928a]">
            ({UserReviews})
          </p>
        </div>
      </div>
      <div className="flex justify-start items-center self-stretch flex-grow-0 flex-shrink-0 overflow-hidden gap-5">
        {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis. */}
        <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-1.5">
          <div className="flex justify-center items-center flex-grow-0 flex-shrink-0 w-[18px] relative gap-2.5">
            {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
            <svg
              width={12}
              height={13}
              viewBox="0 0 12 13"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="flex-grow-0 flex-shrink-0 w-3 h-3 relative"
              preserveAspectRatio="xMidYMid meet"
            >
              <g clip-path="url(#clip0_209_74200)">
                <path
                  d="M10.5 5.0085C10.5 8.5085 6 11.5085 6 11.5085C6 11.5085 1.5 8.5085 1.5 5.0085C1.5 3.81502 1.97411 2.67043 2.81802 1.82652C3.66193 0.982605 4.80653 0.508499 6 0.508499C7.19347 0.508499 8.33807 0.982605 9.18198 1.82652C10.0259 2.67043 10.5 3.81502 10.5 5.0085Z"
                  stroke="#656054"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M6 6.5085C6.82843 6.5085 7.5 5.83693 7.5 5.0085C7.5 4.18007 6.82843 3.5085 6 3.5085C5.17157 3.5085 4.5 4.18007 4.5 5.0085C4.5 5.83693 5.17157 6.5085 6 6.5085Z"
                  stroke="#656054"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_209_74200">
                  <rect width={12} height={12} fill="white" transform="translate(0 0.00849915)" />
                </clipPath>
              </defs>
            </svg>
          </div>
          <p className="flex-grow-0 flex-shrink-0 text-xs text-left capitalize text-[#191200]">
            {AdLocation}
          </p>
        </div>
      </div>
      <div className="flex justify-start items-center self-stretch flex-grow-0 flex-shrink-0 overflow-hidden gap-5">
        {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis. */}
        <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-1.5">
          <div className="flex justify-center items-center flex-grow-0 flex-shrink-0 w-[18px] relative gap-2.5">
            {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
            <svg
              width={12}
              height={13}
              viewBox="0 0 12 13"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="flex-grow-0 flex-shrink-0 w-3 h-3 relative"
              preserveAspectRatio="xMidYMid meet"
            >
              <path
                d="M0.5 6.0085C0.5 6.0085 2.5 2.0085 6 2.0085C9.5 2.0085 11.5 6.0085 11.5 6.0085C11.5 6.0085 9.5 10.0085 6 10.0085C2.5 10.0085 0.5 6.0085 0.5 6.0085Z"
                stroke="#656054"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M6 7.5085C6.82843 7.5085 7.5 6.83693 7.5 6.0085C7.5 5.18007 6.82843 4.5085 6 4.5085C5.17157 4.5085 4.5 5.18007 4.5 6.0085C4.5 6.83693 5.17157 7.5085 6 7.5085Z"
                stroke="#656054"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          <p className="flex-grow-0 flex-shrink-0 text-xs text-left capitalize text-[#656054]">
            {AdViews}+ views on this ad
          </p>
        </div>
      </div>
    </div>
  </div>
  )
}

// Export AdSideM as the default value of this module.
export default AdSideM

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - MOBILE ACTIONS INCOMPLETE
// ------------------------------------------------------------
// The mobile sidebar has seller and listing action controls without bid or
// contact integration. Keep it consistent with desktop behavior.
//
// ISSUE 2 - PLACEHOLDER METRICS
// ------------------------------------------------------------
// Views, bid and review props are currently hardcoded by the parent.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
