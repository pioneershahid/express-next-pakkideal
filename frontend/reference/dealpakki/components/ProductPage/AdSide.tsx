// Purpose. Displays the desktop listing sidebar.
import React from 'react'

// Props feed product and seller presentation.
const AdSide = ({
  AdTitle,
  AdLocation,
  AdPrice,
  UserName,
  UserReviews,
  AdViews,
  TopBid,
  userProfilePicture
}) => {
  // The JSX arranges the price and related sections with the desktop action controls.
  return (
    <div>
  <div className="product__page flex flex-col justify-center items-center flex-grow-0 flex-shrink-0 gap-2.5 pl-5 pr-2.5 pt-6 pb-10">
    {/* Group the related elements in a layout container. It arranges children vertically, uses rounded corners. */}
    <div className="flex flex-col justify-start items-start self-stretch flex-grow gap-12 px-6 py-8 rounded-[20px] bg-white border border-[#e8e7e6]">
      {/* Group the related elements in a layout container. It arranges children with flexbox, spaces children across the available width. */}
      <div className="flex justify-between items-start self-stretch flex-grow-0 flex-shrink-0 relative">
        <p className="flex-grow-0 flex-shrink-0 w-[453px] text-[34px] text-left capitalize text-[#191200]">
          {AdTitle}
        </p>
        {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis. */}
        <div className="flex justify-end items-center flex-grow-0 flex-shrink-0 w-[168px] gap-2.5 pl-12 pt-1">
          <div className="flex justify-center items-center flex-grow-0 flex-shrink-0 w-8 h-8 relative px-[7px] rounded-[75px] border-[0.75px] border-[#e8e7e6]">
            {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
            <svg
              width={6}
              height={12}
              viewBox="0 0 6 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="flex-grow-0 flex-shrink-0 w-[5.84px] h-3 relative"
              preserveAspectRatio="none"
            >
              <g clip-path="url(#clip0_209_72802)">
                <path
                  d="M1.57263 12V6.36925H0.0837402V4.34191H1.57263V2.6103C1.57263 1.24958 2.45212 0 4.47866 0C5.29917 0 5.9059 0.07866 5.9059 0.07866L5.85809 1.97185C5.85809 1.97185 5.23932 1.96583 4.5641 1.96583C3.8333 1.96583 3.71621 2.30261 3.71621 2.86158V4.34191H5.91618L5.82046 6.36925H3.71621V12H1.57263Z"
                  fill="#0059D4"
                />
              </g>
              <defs>
                <clipPath id="clip0_209_72802">
                  <rect width="5.84" height={12} fill="white" transform="translate(0.0800781)" />
                </clipPath>
              </defs>
            </svg>
          </div>
          <div className="flex justify-center items-center flex-grow-0 flex-shrink-0 w-8 h-8 relative px-[7px] rounded-[75px] border-[0.75px] border-[#e8e7e6]">
            {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
            <svg
              width={12}
              height={10}
              viewBox="0 0 12 10"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="flex-grow-0 flex-shrink-0"
              preserveAspectRatio="xMidYMid meet"
            >
              <path
                d="M10.7716 2.48947C10.7789 2.59797 10.7789 2.70646 10.7789 2.81595C10.7789 6.15224 8.30236 10 3.77384 10V9.998C2.43611 10 1.12616 9.60703 0 8.86607C0.194518 8.89007 0.390011 8.90207 0.585991 8.90257C1.6946 8.90357 2.77151 8.52209 3.64368 7.81964C2.59016 7.79914 1.66632 7.09468 1.34359 6.06625C1.71264 6.13924 2.0929 6.12424 2.45512 6.02275C1.30654 5.78477 0.480201 4.74983 0.480201 3.54791C0.480201 3.53691 0.480201 3.52641 0.480201 3.51591C0.822435 3.7114 1.20562 3.81989 1.59758 3.83189C0.515789 3.09044 0.18233 1.61453 0.835598 0.460602C2.08558 2.038 3.92985 2.99694 5.90964 3.09844C5.71122 2.22149 5.98228 1.30255 6.6219 0.686088C7.6135 -0.269852 9.17305 -0.220855 10.1052 0.795581C10.6566 0.684088 11.185 0.476601 11.6686 0.18262C11.4848 0.767083 11.1002 1.26355 10.5864 1.57903C11.0744 1.52004 11.5511 1.38604 12.0001 1.18156C11.6696 1.68952 11.2533 2.132 10.7716 2.48947Z"
                fill="#1D9BF0"
              />
            </svg>
          </div>
          <div className="flex justify-center items-center flex-grow-0 flex-shrink-0 w-8 h-8 px-[7px] rounded-[75px] border-[0.75px] border-[#e8e7e6]">
            <div className="flex justify-center items-center flex-grow-0 flex-shrink-0 relative gap-[7.5px]">
              {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
              <svg
                width={18}
                height={14}
                viewBox="0 0 18 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="flex-grow-0 flex-shrink-0"
                preserveAspectRatio="xMidYMid meet"
              >
                <path
                  d="M3 1H15C15.825 1 16.5 1.675 16.5 2.5V11.5C16.5 12.325 15.825 13 15 13H3C2.175 13 1.5 12.325 1.5 11.5V2.5C1.5 1.675 2.175 1 3 1Z"
                  fill="#6B510B"
                />
                <path d="M16.5 2.5L9 7.75L1.5 2.5" fill="#6B510B" />
                <path
                  d="M16.5 2.5C16.5 1.675 15.825 1 15 1H3C2.175 1 1.5 1.675 1.5 2.5M16.5 2.5V11.5C16.5 12.325 15.825 13 15 13H3C2.175 13 1.5 12.325 1.5 11.5V2.5M16.5 2.5L9 7.75L1.5 2.5"
                  stroke="white"
                  stroke-width="1.125"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>
          </div>
          <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 w-8 h-8 px-[7px] rounded-[75px] border-[0.75px] border-[#e8e7e6]">
            <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-[7.5px] px-[1.5px]">
              {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
              <svg
                width={16}
                height={16}
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="flex-grow-0 flex-shrink-0 w-[15px] h-[15px] relative"
                preserveAspectRatio="none"
              >
                <path
                  d="M6.74988 8.62498C7.01829 8.98381 7.36073 9.28072 7.75397 9.49557C8.14722 9.71041 8.58207 9.83818 9.02904 9.87019C9.476 9.9022 9.92462 9.83771 10.3445 9.68109C10.7643 9.52448 11.1456 9.2794 11.4624 8.96248L13.3374 7.08748C13.9066 6.4981 14.2216 5.70871 14.2145 4.88935C14.2074 4.06998 13.8787 3.2862 13.2993 2.7068C12.7199 2.1274 11.9361 1.79874 11.1168 1.79162C10.2974 1.7845 9.50801 2.09948 8.91863 2.66873L7.84363 3.73748M9.24988 7.37498C8.98147 7.01615 8.63903 6.71924 8.24579 6.50439C7.85254 6.28954 7.41769 6.16178 6.97072 6.12977C6.52376 6.09776 6.07514 6.16225 5.65529 6.31887C5.23544 6.47548 4.85418 6.72056 4.53738 7.03748L2.66238 8.91248C2.09314 9.50186 1.77815 10.2912 1.78527 11.1106C1.79239 11.93 2.12105 12.7138 2.70045 13.2932C3.27985 13.8726 4.06364 14.2012 4.883 14.2083C5.70237 14.2155 6.49175 13.9005 7.08113 13.3312L8.14988 12.2625"
                  stroke="#6B510B"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 gap-6">
        {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
        <div className="flex justify-start items-center self-stretch flex-grow-0 flex-shrink-0 overflow-hidden gap-1.5">
          {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis. */}
          <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-1.5">
            <div className="flex-grow-0 flex-shrink-0 w-[22.95px] h-[25.08px]">
              <div className="w-[22.95px] h-[22.95px] absolute left-0 top-[3.46px] overflow-hidden rounded-[85px]" />
              <div className="flex justify-between items-center w-[8.5px] h-[8.5px] absolute left-[14.45px] top-[20.04px] p-[1.7000000476837158px] rounded-[85px] bg-[#328c0e]">
                {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
                <svg
                  width={6}
                  height={6}
                  viewBox="0 0 6 6"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="flex-grow-0 flex-shrink-0 w-[5.1px] h-[5.1px] relative"
                  preserveAspectRatio="xMidYMid meet"
                >
                  <g clip-path="url(#clip0_209_72816)">
                    <path
                      d="M4.40024 2.01251L2.06274 4.35001L1.00024 3.28751"
                      stroke="white"
                      stroke-width="0.6375"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_209_72816">
                      <rect
                        width="5.1"
                        height="5.1"
                        fill="white"
                        transform="translate(0.150146 0.737518)"
                      />
                    </clipPath>
                  </defs>
                </svg>
              </div>
            </div>
            <div className="flex-grow-0 flex-shrink-0 w-[129px] h-8">
              <div className="flex justify-start items-center h-8 absolute left-[28.95px] top-0 rounded-[100px]">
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
              width={11}
              height={10}
              viewBox="0 0 11 10"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="flex-grow-0 flex-shrink-0 w-2.5 h-2.5 relative"
              preserveAspectRatio="xMidYMid meet"
            >
              <g clip-path="url(#clip0_209_72820)">
                <path
                  d="M5.94987 0.833344L7.23737 3.44168L10.1165 3.86251L8.0332 5.89168L8.52487 8.75834L5.94987 7.40418L3.37487 8.75834L3.86654 5.89168L1.7832 3.86251L4.66237 3.44168L5.94987 0.833344Z"
                  fill="#FFC01A"
                  stroke="#FFC01A"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_209_72820">
                  <rect width={10} height={10} fill="white" transform="translate(0.949951)" />
                </clipPath>
              </defs>
            </svg>
            {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
            <svg
              width={11}
              height={10}
              viewBox="0 0 11 10"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="flex-grow-0 flex-shrink-0 w-2.5 h-2.5 relative"
              preserveAspectRatio="xMidYMid meet"
            >
              <g clip-path="url(#clip0_209_72821)">
                <path
                  d="M5.94987 0.833344L7.23737 3.44168L10.1165 3.86251L8.0332 5.89168L8.52487 8.75834L5.94987 7.40418L3.37487 8.75834L3.86654 5.89168L1.7832 3.86251L4.66237 3.44168L5.94987 0.833344Z"
                  fill="#FFC01A"
                  stroke="#FFC01A"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_209_72821">
                  <rect width={10} height={10} fill="white" transform="translate(0.949951)" />
                </clipPath>
              </defs>
            </svg>
            {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
            <svg
              width={11}
              height={10}
              viewBox="0 0 11 10"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="flex-grow-0 flex-shrink-0 w-2.5 h-2.5 relative"
              preserveAspectRatio="xMidYMid meet"
            >
              <g clip-path="url(#clip0_209_72822)">
                <path
                  d="M5.94987 0.833344L7.23737 3.44168L10.1165 3.86251L8.0332 5.89168L8.52487 8.75834L5.94987 7.40418L3.37487 8.75834L3.86654 5.89168L1.7832 3.86251L4.66237 3.44168L5.94987 0.833344Z"
                  fill="#FFC01A"
                  stroke="#FFC01A"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_209_72822">
                  <rect width={10} height={10} fill="white" transform="translate(0.949951)" />
                </clipPath>
              </defs>
            </svg>
            {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
            <svg
              width={11}
              height={10}
              viewBox="0 0 11 10"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="flex-grow-0 flex-shrink-0 w-2.5 h-2.5 relative"
              preserveAspectRatio="xMidYMid meet"
            >
              <g clip-path="url(#clip0_209_72823)">
                <path
                  d="M5.94987 0.833344L7.23737 3.44168L10.1165 3.86251L8.0332 5.89168L8.52487 8.75834L5.94987 7.40418L3.37487 8.75834L3.86654 5.89168L1.7832 3.86251L4.66237 3.44168L5.94987 0.833344Z"
                  fill="#FFC01A"
                  stroke="#FFC01A"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_209_72823">
                  <rect width={10} height={10} fill="white" transform="translate(0.949951)" />
                </clipPath>
              </defs>
            </svg>
            {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
            <svg
              width={11}
              height={10}
              viewBox="0 0 11 10"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="flex-grow-0 flex-shrink-0 w-2.5 h-2.5 relative"
              preserveAspectRatio="xMidYMid meet"
            >
              <g clip-path="url(#clip0_209_72824)">
                <path
                  d="M5.94987 0.833344L7.23737 3.44168L10.1165 3.86251L8.0332 5.89168L8.52487 8.75834L5.94987 7.40418L3.37487 8.75834L3.86654 5.89168L1.7832 3.86251L4.66237 3.44168L5.94987 0.833344Z"
                  fill="#FFC01A"
                  stroke="#FFC01A"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_209_72824">
                  <rect width={10} height={10} fill="white" transform="translate(0.949951)" />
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
          <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2">
            {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
            <svg
              width={15}
              height={15}
              viewBox="0 0 15 15"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="flex-grow-0 flex-shrink-0 w-[15px] h-[15px] relative"
              preserveAspectRatio="xMidYMid meet"
            >
              <g clip-path="url(#clip0_209_72828)">
                <path
                  d="M13.125 6.25C13.125 10.625 7.5 14.375 7.5 14.375C7.5 14.375 1.875 10.625 1.875 6.25C1.875 4.75816 2.46763 3.32742 3.52252 2.27252C4.57742 1.21763 6.00816 0.625 7.5 0.625C8.99184 0.625 10.4226 1.21763 11.4775 2.27252C12.5324 3.32742 13.125 4.75816 13.125 6.25Z"
                  stroke="#656054"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M7.5 8.125C8.53553 8.125 9.375 7.28553 9.375 6.25C9.375 5.21447 8.53553 4.375 7.5 4.375C6.46447 4.375 5.625 5.21447 5.625 6.25C5.625 7.28553 6.46447 8.125 7.5 8.125Z"
                  stroke="#656054"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_209_72828">
                  <rect width={15} height={15} fill="white" />
                </clipPath>
              </defs>
            </svg>
            <p className="flex-grow-0 flex-shrink-0 text-sm text-left capitalize text-[#191200]">
              {AdLocation}
            </p>
          </div>
        </div>
        <div className="flex justify-start items-center self-stretch flex-grow-0 flex-shrink-0 overflow-hidden gap-5">
          {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis. */}
          <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2">
            {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
            <svg
              width={17}
              height={17}
              viewBox="0 0 17 17"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="flex-grow-0 flex-shrink-0 w-[17px] h-[17px] relative"
              preserveAspectRatio="xMidYMid meet"
            >
              <g clip-path="url(#clip0_209_72832)">
                <path
                  d="M0.708252 8.50001C0.708252 8.50001 3.54159 2.83334 8.49992 2.83334C13.4583 2.83334 16.2916 8.50001 16.2916 8.50001C16.2916 8.50001 13.4583 14.1667 8.49992 14.1667C3.54159 14.1667 0.708252 8.50001 0.708252 8.50001Z"
                  stroke="#656054"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M8.49992 10.625C9.67352 10.625 10.6249 9.67362 10.6249 8.50001C10.6249 7.32641 9.67352 6.37501 8.49992 6.37501C7.32631 6.37501 6.37492 7.32641 6.37492 8.50001C6.37492 9.67362 7.32631 10.625 8.49992 10.625Z"
                  stroke="#656054"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_209_72832">
                  <rect width={17} height={17} fill="white" />
                </clipPath>
              </defs>
            </svg>
            <p className="flex-grow-0 flex-shrink-0 text-sm text-left capitalize text-[#656054]">
              {AdViews}+ views on this ad
            </p>
          </div>
        </div>
      </div>
      {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis. */}
      <div className="flex justify-start items-center self-stretch flex-grow-0 flex-shrink-0 gap-10">
        <div className="flex flex-col justify-center items-start flex-grow-0 flex-shrink-0 relative gap-2">
          <p className="flex-grow-0 flex-shrink-0 text-xs text-left capitalize text-[#95928a]">
            ASKING PRICE
          </p>
          <p className="flex-grow-0 flex-shrink-0 text-[34px] font-medium text-left capitalize text-[#191200]">
            Rs {AdPrice}
          </p>
        </div>
        {/* Group the related elements in a layout container. It arranges children vertically, spaces children across the available width. */}
        <div className="flex flex-col justify-between items-start flex-grow-0 flex-shrink-0 h-[60px] relative">
          <p className="flex-grow-0 flex-shrink-0 text-xs text-left capitalize text-[#95928a]">
            BEST BID
          </p>
          <p className="flex-grow-0 flex-shrink-0 text-[34px] font-medium text-left capitalize text-[#474133]">
            Rs {TopBid}
          </p>
        </div>
      </div>
      {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis. */}
      <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-4">
        <p className="flex-grow-0 flex-shrink-0 text-base text-left capitalize text-[#171000]">
          make an offer
        </p>
        <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 w-[235px] h-10 relative gap-2.5 pl-[15px] pr-[75px] py-3 rounded-[100px] bg-white border border-[#e8e7e6]">
          {/* Render the input control with input type 'number'. */}
          <input className="input-field_ad"
          placeholder='Enter your bid'
          type='number'>
          </input>
        </div>
        <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 h-10 px-2 rounded-[100px] bg-[#ffc019] cursor-pointer">
          <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-2">
            <p className="flex-grow-0 flex-shrink-0 text-xs font-medium text-left uppercase text-[#191200]">
              place bid
            </p>
          </div>
        </div>
      </div>
      <div className="flex justify-start items-start flex-grow-0 flex-shrink-0 w-[643px] h-[116px] gap-6">
        {/* Group the related elements in a layout container. It arranges children vertically, aligns items on the cross axis, uses rounded corners. */}
        <div className="flex flex-col justify-center items-center self-stretch flex-grow-0 flex-shrink-0 w-[100px] relative gap-4 px-4 py-2 rounded-[10px] bg-[#fff9e8] cursor-pointer">
          {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
          <svg
            width={24}
            height={24}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="flex-grow-0 flex-shrink-0 w-6 h-6 relative"
            preserveAspectRatio="none"
          >
            <path
              d="M15.0499 5C16.0267 5.19057 16.9243 5.66826 17.628 6.37194C18.3317 7.07561 18.8094 7.97326 18.9999 8.95M15.0499 1C17.0792 1.22544 18.9715 2.13417 20.4162 3.57701C21.8608 5.01984 22.7719 6.91101 22.9999 8.94M21.9999 16.92V19.92C22.0011 20.1985 21.944 20.4742 21.8324 20.7293C21.7209 20.9845 21.5572 21.2136 21.352 21.4019C21.1468 21.5901 20.9045 21.7335 20.6407 21.8227C20.3769 21.9119 20.0973 21.9451 19.8199 21.92C16.7428 21.5856 13.7869 20.5341 11.1899 18.85C8.77376 17.3147 6.72527 15.2662 5.18993 12.85C3.49991 10.2412 2.44818 7.27099 2.11993 4.18C2.09494 3.90347 2.12781 3.62476 2.21643 3.36162C2.30506 3.09849 2.4475 2.85669 2.6347 2.65162C2.82189 2.44655 3.04974 2.28271 3.30372 2.17052C3.55771 2.05833 3.83227 2.00026 4.10993 2H7.10993C7.59524 1.99522 8.06572 2.16708 8.43369 2.48353C8.80166 2.79999 9.04201 3.23945 9.10993 3.72C9.23656 4.68007 9.47138 5.62273 9.80993 6.53C9.94448 6.88792 9.9736 7.27691 9.89384 7.65088C9.81408 8.02485 9.6288 8.36811 9.35993 8.64L8.08993 9.91C9.51349 12.4135 11.5864 14.4864 14.0899 15.91L15.3599 14.64C15.6318 14.3711 15.9751 14.1858 16.3491 14.1061C16.723 14.0263 17.112 14.0555 17.4699 14.19C18.3772 14.5286 19.3199 14.7634 20.2799 14.89C20.7657 14.9585 21.2093 15.2032 21.5265 15.5775C21.8436 15.9518 22.0121 16.4296 21.9999 16.92Z"
              stroke="#6B510B"
              stroke-width={2}
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <p className="self-stretch flex-grow-0 flex-shrink-0 w-[68px] text-xs text-center capitalize text-[#6b510b]">
            call the buyer
          </p>
        </div>
        {/* Group the related elements in a layout container. It arranges children vertically, aligns items on the cross axis, uses rounded corners. */}
        <div className="flex flex-col justify-center items-center self-stretch flex-grow-0 flex-shrink-0 w-[100px] relative gap-4 px-4 py-2 rounded-[10px] bg-[#fff9e8] cursor-pointer">
          {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
          <svg
            width={24}
            height={24}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="flex-grow-0 flex-shrink-0 w-6 h-6 relative"
            preserveAspectRatio="none"
          >
            <path
              d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z"
              stroke="#6B510B"
              stroke-width={2}
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <p className="self-stretch flex-grow-0 flex-shrink-0 w-[68px] text-xs text-center capitalize text-[#6b510b]">
            send message
          </p>
        </div>
        {/* Group the related elements in a layout container. It arranges children vertically, aligns items on the cross axis, uses rounded corners. */}
        <div className="flex flex-col justify-center items-center self-stretch flex-grow-0 flex-shrink-0 w-[100px] relative gap-4 px-4 py-2 rounded-[10px] bg-[#fff9e8] cursor-pointer">
          {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
          <svg
            width={24}
            height={24}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="flex-grow-0 flex-shrink-0 w-6 h-6 relative"
            preserveAspectRatio="none"
          >
            <path
              d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8M14 2L20 8M14 2V8H20M16 13H8M16 17H8M10 9H8"
              stroke="#6B510B"
              stroke-width={2}
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <p className="self-stretch flex-grow-0 flex-shrink-0 w-[68px] text-xs text-center capitalize text-[#6b510b]">
            leave feedback
          </p>
        </div>
        {/* Group the related elements in a layout container. It arranges children vertically, aligns items on the cross axis, uses rounded corners. */}
        <div className="flex flex-col justify-center items-center self-stretch flex-grow-0 flex-shrink-0 w-[100px] relative gap-4 px-4 py-2 rounded-[10px] bg-[#fff9e8] cursor-pointer">
          {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
          <svg
            width={24}
            height={24}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="flex-grow-0 flex-shrink-0 w-6 h-6 relative"
            preserveAspectRatio="none"
          >
            <path
              d="M11.9998 7.99999V12M11.9998 16H12.0098M10.2898 2.85999L1.81978 17C1.64514 17.3024 1.55274 17.6453 1.55177 17.9945C1.55079 18.3437 1.64127 18.6871 1.8142 18.9905C1.98714 19.2939 2.2365 19.5467 2.53748 19.7238C2.83847 19.9009 3.18058 19.9962 3.52978 20H20.4698C20.819 19.9962 21.1611 19.9009 21.4621 19.7238C21.7631 19.5467 22.0124 19.2939 22.1854 18.9905C22.3583 18.6871 22.4488 18.3437 22.4478 17.9945C22.4468 17.6453 22.3544 17.3024 22.1798 17L13.7098 2.85999C13.5315 2.5661 13.2805 2.32311 12.981 2.15447C12.6814 1.98584 12.3435 1.89725 11.9998 1.89725C11.656 1.89725 11.3181 1.98584 11.0186 2.15447C10.7191 2.32311 10.468 2.5661 10.2898 2.85999Z"
              stroke="#6B510B"
              stroke-width={2}
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <p className="self-stretch flex-grow-0 flex-shrink-0 w-[68px] text-xs text-center capitalize text-[#6b510b]">
            <span className="self-stretch flex-grow-0 flex-shrink-0 w-[68px] text-xs text-center capitalize text-[#6b510b]">
              report{" "}
            </span>
            <br />
            <span className="self-stretch flex-grow-0 flex-shrink-0 w-[68px] text-xs text-center capitalize text-[#6b510b]">
              ad
            </span>
          </p>
        </div>
      </div>
    </div>
  </div>
  <div>
  </div>
  </div>
  )
}

// Export AdSide as the default value of this module.
export default AdSide

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - BID AND CONTACT CONTROLS DISCONNECTED
// ------------------------------------------------------------
// The sidebar presents bidding and seller contact UI without handlers for
// submitting real bids or opening an actual conversation.
//
// ISSUE 2 - PLACEHOLDER METRICS
// ------------------------------------------------------------
// The parent supplies fixed views, review counts, top bid and profile image.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
