// Purpose. Presents bids in the profile area.
import React from 'react'

// Define the BidDetails React component. It returns the interface rendered by its caller.
const BidDetails = () => {
  // The static JSX groups the bid section, its rows, and associated action controls for the responsive layout.
  return (
    <div className="flex flex-col justify-start items-start self-stretch flex-grow overflow-hidden gap-8 pl-6 pr-10 pt-10 bg-white">
  <div className="flex justify-start items-center self-stretch flex-grow-0 flex-shrink-0 gap-2.5">
    <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative">
      <p className="flex-grow-0 flex-shrink-0 text-2xl font-medium text-left capitalize text-black">
        Bid Details
      </p>
    </div>
  </div>
  {/* Group the related elements in a layout container. It arranges children vertically, aligns items on the cross axis. */}
  <div className="flex flex-col justify-start items-center self-stretch flex-grow gap-8">
    {/* Group the related elements in a layout container. It arranges children with flexbox, clips overflowing content, applies responsive visibility or layout. */}
    <div className="flex justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-6">
      {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, uses rounded corners. */}
      <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 h-8 relative px-1.5 rounded-[100px] bg-[#ffc019]">
        <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-2">
          <p className="flex-grow-0 flex-shrink-0 text-xs text-left capitalize text-[#191200]">
            Samsung S20FE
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
            stroke-width="1.33333"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </div>
      <div className="flex-grow-0 flex-shrink-0 w-[119px] h-8">
        {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, uses rounded corners. */}
        <div className="flex justify-start items-center h-8 absolute left-[161px] top-0 px-1.5 rounded-[100px] bg-white border border-[#e8e7e6]">
          <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-2">
            <p className="flex-grow-0 flex-shrink-0 text-xs text-left capitalize text-[#6b510b]">
              Iphone 14 pro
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
              stroke="#8C6A0E"
              stroke-width="1.33333"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
    <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 gap-6">
      {/* Group the related elements in a layout container. It arranges children vertically, clips overflowing content, applies responsive visibility or layout. */}
      <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 overflow-hidden gap-4 p-4 bg-white border-t-0 border-r-0 border-b-[1.5px] border-l-0 border-[#e8e7e6]">
        {/* Group the related elements in a layout container. It arranges children with flexbox, spaces children across the available width, clips overflowing content, applies responsive visibility or layout. */}
        <div className="flex justify-between items-start self-stretch flex-grow-0 flex-shrink-0 overflow-hidden">
          {/* Group the related elements in a layout container. It arranges children with flexbox, clips overflowing content, applies responsive visibility or layout. */}
          <div className="flex justify-start items-start flex-grow-0 flex-shrink-0 w-[550px] overflow-hidden gap-4">
            <div className="flex justify-start items-start flex-grow-0 flex-shrink-0 relative gap-[8.75px]">
              {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
              <svg
                width={70}
                height={70}
                viewBox="0 0 70 70"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="flex-grow-0 flex-shrink-0 w-[70px] h-[70px] relative"
                preserveAspectRatio="xMidYMid meet"
              >
                <circle cx="54.25" cy="64.75" r="5.25" fill="#41B512" />
              </svg>
            </div>
            <div className="flex flex-col justify-start items-start flex-grow-0 flex-shrink-0 overflow-hidden gap-4">
              {/* Group the related elements in a layout container. It arranges children vertically, clips overflowing content, applies responsive visibility or layout. */}
              <div className="flex flex-col justify-start items-start flex-grow-0 flex-shrink-0 relative overflow-hidden gap-2">
                <div className="flex justify-start items-start flex-grow-0 flex-shrink-0 relative">
                  <p className="flex-grow-0 flex-shrink-0 text-lg font-medium text-left text-[#191200]">
                    Hadi Khan
                  </p>
                  <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative overflow-hidden gap-[7.272728443145752px]">
                    {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
                    <svg
                      width={16}
                      height={16}
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="flex-grow-0 flex-shrink-0 w-4 h-4 relative"
                      preserveAspectRatio="xMidYMid meet"
                    >
                      <path
                        d="M7.99998 1.33325C4.31998 1.33325 1.33331 4.31992 1.33331 7.99992C1.33331 11.6799 4.31998 14.6666 7.99998 14.6666C11.68 14.6666 14.6666 11.6799 14.6666 7.99992C14.6666 4.31992 11.68 1.33325 7.99998 1.33325ZM6.66665 11.3333L3.33331 7.99992L4.27331 7.05992L6.66665 9.44658L11.7266 4.38658L12.6666 5.33325L6.66665 11.3333Z"
                        fill="#328C0E"
                      />
                    </svg>
                  </div>
                </div>
                <p className="flex-grow-0 flex-shrink-0 text-sm text-left capitalize text-[#656054]">
                  Lahore, Pakistan
                </p>
                {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis. */}
                <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2">
                  <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 overflow-hidden gap-[5.617295742034912px]">
                    {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis. */}
                    <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-[2.1287331581115723px]">
                      {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
                      <svg
                        width={11}
                        height={12}
                        viewBox="0 0 11 12"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="flex-grow-0 flex-shrink-0 w-[10.64px] h-[10.64px] relative"
                        preserveAspectRatio="xMidYMid meet"
                      >
                        <g clip-path="url(#clip0_280_48397)">
                          <path
                            d="M5.32182 1.56506L6.69219 4.34129L9.75668 4.78921L7.53925 6.94898L8.06257 10.0002L5.32182 8.55884L2.58108 10.0002L3.10439 6.94898L0.886963 4.78921L3.95145 4.34129L5.32182 1.56506Z"
                            fill="#FFC01A"
                            stroke="#FFC01A"
                            stroke-width="1.33046"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </g>
                        <defs>
                          <clipPath id="clip0_280_48397">
                            <rect
                              width="10.6437"
                              height="10.6437"
                              fill="white"
                              transform="translate(0 0.678162)"
                            />
                          </clipPath>
                        </defs>
                      </svg>
                      {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
                      <svg
                        width={12}
                        height={12}
                        viewBox="0 0 12 12"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="flex-grow-0 flex-shrink-0 w-[10.64px] h-[10.64px] relative"
                        preserveAspectRatio="xMidYMid meet"
                      >
                        <g clip-path="url(#clip0_280_48398)">
                          <path
                            d="M6.09422 1.56506L7.46459 4.34129L10.5291 4.78921L8.31165 6.94898L8.83497 10.0002L6.09422 8.55884L3.35348 10.0002L3.87679 6.94898L1.65936 4.78921L4.72385 4.34129L6.09422 1.56506Z"
                            fill="#FFC01A"
                            stroke="#FFC01A"
                            stroke-width="1.33046"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </g>
                        <defs>
                          <clipPath id="clip0_280_48398">
                            <rect
                              width="10.6437"
                              height="10.6437"
                              fill="white"
                              transform="translate(0.7724 0.678162)"
                            />
                          </clipPath>
                        </defs>
                      </svg>
                      {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
                      <svg
                        width={12}
                        height={12}
                        viewBox="0 0 12 12"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="flex-grow-0 flex-shrink-0 w-[10.64px] h-[10.64px] relative"
                        preserveAspectRatio="xMidYMid meet"
                      >
                        <g clip-path="url(#clip0_280_48399)">
                          <path
                            d="M5.86662 1.56506L7.23699 4.34129L10.3015 4.78921L8.08405 6.94898L8.60737 10.0002L5.86662 8.55884L3.12588 10.0002L3.64919 6.94898L1.43176 4.78921L4.49625 4.34129L5.86662 1.56506Z"
                            fill="#FFC01A"
                            stroke="#FFC01A"
                            stroke-width="1.33046"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </g>
                        <defs>
                          <clipPath id="clip0_280_48399">
                            <rect
                              width="10.6437"
                              height="10.6437"
                              fill="white"
                              transform="translate(0.5448 0.678162)"
                            />
                          </clipPath>
                        </defs>
                      </svg>
                      {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
                      <svg
                        width={11}
                        height={12}
                        viewBox="0 0 11 12"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="flex-grow-0 flex-shrink-0 w-[10.64px] h-[10.64px] relative"
                        preserveAspectRatio="xMidYMid meet"
                      >
                        <g clip-path="url(#clip0_280_48400)">
                          <path
                            d="M5.63902 1.56506L7.00939 4.34129L10.0739 4.78921L7.85645 6.94898L8.37977 10.0002L5.63902 8.55884L2.89828 10.0002L3.42159 6.94898L1.20416 4.78921L4.26865 4.34129L5.63902 1.56506Z"
                            fill="#FFC01A"
                            stroke="#FFC01A"
                            stroke-width="1.33046"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </g>
                        <defs>
                          <clipPath id="clip0_280_48400">
                            <rect
                              width="10.6437"
                              height="10.6437"
                              fill="white"
                              transform="translate(0.3172 0.678162)"
                            />
                          </clipPath>
                        </defs>
                      </svg>
                      {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
                      <svg
                        width={11}
                        height={12}
                        viewBox="0 0 11 12"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="flex-grow-0 flex-shrink-0 w-[10.64px] h-[10.64px] relative"
                        preserveAspectRatio="xMidYMid meet"
                      >
                        <g clip-path="url(#clip0_280_48401)">
                          <path
                            d="M5.41142 1.56506L6.78179 4.34129L9.84628 4.78921L7.62885 6.94898L8.15217 10.0002L5.41142 8.55884L2.67068 10.0002L3.19399 6.94898L0.976562 4.78921L4.04105 4.34129L5.41142 1.56506Z"
                            fill="#FFC01A"
                            stroke="#FFC01A"
                            stroke-width="1.33046"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </g>
                        <defs>
                          <clipPath id="clip0_280_48401">
                            <rect
                              width="10.6437"
                              height="10.6437"
                              fill="white"
                              transform="translate(0.0895996 0.678162)"
                            />
                          </clipPath>
                        </defs>
                      </svg>
                    </div>
                  </div>
                  <p className="flex-grow-0 flex-shrink-0 w-[100px] text-[10px] text-left capitalize text-[#656054]">
                    based on 3 ratings
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* Group the related elements in a layout container. It arranges children vertically, clips overflowing content, applies responsive visibility or layout. */}
          <div className="flex flex-col justify-start items-end flex-grow-0 flex-shrink-0 w-[350px] relative overflow-hidden gap-4">
            <p className="flex-grow-0 flex-shrink-0 text-lg font-medium text-left text-[#191200]">
              Proposed Bid : Rs 50,000
            </p>
            <p className="flex-grow-0 flex-shrink-0 text-base text-left capitalize text-[#656054]">
              Your Asking Price : Rs 60,000
            </p>
          </div>
        </div>
        {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
        <div className="flex justify-end items-center self-stretch flex-grow-0 flex-shrink-0 overflow-hidden gap-6">
          {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, uses rounded corners. */}
          <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 h-10 relative px-2 rounded-[100px] bg-white border border-[#e8e7e6]">
            <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-2">
              <p className="flex-grow-0 flex-shrink-0 text-xs font-medium text-left uppercase text-[#6b510b]">
                Reject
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
                stroke="#8C6A0E"
                stroke-width="1.33333"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, uses rounded corners. */}
          <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 h-10 relative px-2 rounded-[100px] bg-[#ffc019]">
            <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-2">
              <p className="flex-grow-0 flex-shrink-0 text-xs font-medium text-left uppercase text-[#191200]">
                Message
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
                stroke-width="1.33333"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
      {/* Group the related elements in a layout container. It arranges children vertically, clips overflowing content, applies responsive visibility or layout. */}
      <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 overflow-hidden gap-4 p-4 bg-white border-t-0 border-r-0 border-b-[1.5px] border-l-0 border-[#e8e7e6]">
        {/* Group the related elements in a layout container. It arranges children with flexbox, spaces children across the available width, clips overflowing content, applies responsive visibility or layout. */}
        <div className="flex justify-between items-start self-stretch flex-grow-0 flex-shrink-0 overflow-hidden">
          {/* Group the related elements in a layout container. It arranges children with flexbox, clips overflowing content, applies responsive visibility or layout. */}
          <div className="flex justify-start items-start flex-grow-0 flex-shrink-0 w-[550px] overflow-hidden gap-4">
            <div className="flex justify-start items-start flex-grow-0 flex-shrink-0 relative gap-[8.75px]">
              {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
              <svg
                width={70}
                height={70}
                viewBox="0 0 70 70"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="flex-grow-0 flex-shrink-0 w-[70px] h-[70px] relative"
                preserveAspectRatio="xMidYMid meet"
              >
                <circle cx="54.25" cy="64.75" r="5.25" fill="#41B512" />
              </svg>
            </div>
            <div className="flex flex-col justify-start items-start flex-grow-0 flex-shrink-0 overflow-hidden gap-4">
              {/* Group the related elements in a layout container. It arranges children vertically, clips overflowing content, applies responsive visibility or layout. */}
              <div className="flex flex-col justify-start items-start flex-grow-0 flex-shrink-0 relative overflow-hidden gap-2">
                <div className="flex justify-start items-start flex-grow-0 flex-shrink-0 relative">
                  <p className="flex-grow-0 flex-shrink-0 text-lg font-medium text-left text-[#191200]">
                    Hadi Khan
                  </p>
                  <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative overflow-hidden gap-[7.272728443145752px]">
                    {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
                    <svg
                      width={16}
                      height={16}
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="flex-grow-0 flex-shrink-0 w-4 h-4 relative"
                      preserveAspectRatio="xMidYMid meet"
                    >
                      <path
                        d="M7.99998 1.33337C4.31998 1.33337 1.33331 4.32004 1.33331 8.00004C1.33331 11.68 4.31998 14.6667 7.99998 14.6667C11.68 14.6667 14.6666 11.68 14.6666 8.00004C14.6666 4.32004 11.68 1.33337 7.99998 1.33337ZM6.66665 11.3334L3.33331 8.00004L4.27331 7.06004L6.66665 9.44671L11.7266 4.38671L12.6666 5.33337L6.66665 11.3334Z"
                        fill="#328C0E"
                      />
                    </svg>
                  </div>
                </div>
                <p className="flex-grow-0 flex-shrink-0 text-sm text-left capitalize text-[#656054]">
                  Lahore, Pakistan
                </p>
                {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis. */}
                <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2">
                  <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 overflow-hidden gap-[5.617295742034912px]">
                    {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis. */}
                    <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-[2.1287331581115723px]">
                      {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
                      <svg
                        width={11}
                        height={12}
                        viewBox="0 0 11 12"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="flex-grow-0 flex-shrink-0 w-[10.64px] h-[10.64px] relative"
                        preserveAspectRatio="xMidYMid meet"
                      >
                        <g clip-path="url(#clip0_280_48425)">
                          <path
                            d="M5.32182 1.56516L6.69219 4.34138L9.75668 4.7893L7.53925 6.94908L8.06257 10.0003L5.32182 8.55893L2.58108 10.0003L3.10439 6.94908L0.886963 4.7893L3.95145 4.34138L5.32182 1.56516Z"
                            fill="#FFC01A"
                            stroke="#FFC01A"
                            stroke-width="1.33046"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </g>
                        <defs>
                          <clipPath id="clip0_280_48425">
                            <rect
                              width="10.6437"
                              height="10.6437"
                              fill="white"
                              transform="translate(0 0.678162)"
                            />
                          </clipPath>
                        </defs>
                      </svg>
                      {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
                      <svg
                        width={12}
                        height={12}
                        viewBox="0 0 12 12"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="flex-grow-0 flex-shrink-0 w-[10.64px] h-[10.64px] relative"
                        preserveAspectRatio="xMidYMid meet"
                      >
                        <g clip-path="url(#clip0_280_48426)">
                          <path
                            d="M6.09422 1.56516L7.46459 4.34138L10.5291 4.7893L8.31165 6.94908L8.83497 10.0003L6.09422 8.55893L3.35348 10.0003L3.87679 6.94908L1.65936 4.7893L4.72385 4.34138L6.09422 1.56516Z"
                            fill="#FFC01A"
                            stroke="#FFC01A"
                            stroke-width="1.33046"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </g>
                        <defs>
                          <clipPath id="clip0_280_48426">
                            <rect
                              width="10.6437"
                              height="10.6437"
                              fill="white"
                              transform="translate(0.7724 0.678162)"
                            />
                          </clipPath>
                        </defs>
                      </svg>
                      {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
                      <svg
                        width={12}
                        height={12}
                        viewBox="0 0 12 12"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="flex-grow-0 flex-shrink-0 w-[10.64px] h-[10.64px] relative"
                        preserveAspectRatio="xMidYMid meet"
                      >
                        <g clip-path="url(#clip0_280_48427)">
                          <path
                            d="M5.86662 1.56516L7.23699 4.34138L10.3015 4.7893L8.08405 6.94908L8.60737 10.0003L5.86662 8.55893L3.12588 10.0003L3.64919 6.94908L1.43176 4.7893L4.49625 4.34138L5.86662 1.56516Z"
                            fill="#FFC01A"
                            stroke="#FFC01A"
                            stroke-width="1.33046"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </g>
                        <defs>
                          <clipPath id="clip0_280_48427">
                            <rect
                              width="10.6437"
                              height="10.6437"
                              fill="white"
                              transform="translate(0.5448 0.678162)"
                            />
                          </clipPath>
                        </defs>
                      </svg>
                      {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
                      <svg
                        width={11}
                        height={12}
                        viewBox="0 0 11 12"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="flex-grow-0 flex-shrink-0 w-[10.64px] h-[10.64px] relative"
                        preserveAspectRatio="xMidYMid meet"
                      >
                        <g clip-path="url(#clip0_280_48428)">
                          <path
                            d="M5.63902 1.56516L7.00939 4.34138L10.0739 4.7893L7.85645 6.94908L8.37977 10.0003L5.63902 8.55893L2.89828 10.0003L3.42159 6.94908L1.20416 4.7893L4.26865 4.34138L5.63902 1.56516Z"
                            fill="#FFC01A"
                            stroke="#FFC01A"
                            stroke-width="1.33046"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </g>
                        <defs>
                          <clipPath id="clip0_280_48428">
                            <rect
                              width="10.6437"
                              height="10.6437"
                              fill="white"
                              transform="translate(0.3172 0.678162)"
                            />
                          </clipPath>
                        </defs>
                      </svg>
                      {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
                      <svg
                        width={11}
                        height={12}
                        viewBox="0 0 11 12"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="flex-grow-0 flex-shrink-0 w-[10.64px] h-[10.64px] relative"
                        preserveAspectRatio="xMidYMid meet"
                      >
                        <g clip-path="url(#clip0_280_48429)">
                          <path
                            d="M5.41142 1.56516L6.78179 4.34138L9.84628 4.7893L7.62885 6.94908L8.15217 10.0003L5.41142 8.55893L2.67068 10.0003L3.19399 6.94908L0.976562 4.7893L4.04105 4.34138L5.41142 1.56516Z"
                            fill="#FFC01A"
                            stroke="#FFC01A"
                            stroke-width="1.33046"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </g>
                        <defs>
                          <clipPath id="clip0_280_48429">
                            <rect
                              width="10.6437"
                              height="10.6437"
                              fill="white"
                              transform="translate(0.0895996 0.678162)"
                            />
                          </clipPath>
                        </defs>
                      </svg>
                    </div>
                  </div>
                  <p className="flex-grow-0 flex-shrink-0 w-[100px] text-[10px] text-left capitalize text-[#656054]">
                    based on 3 ratings
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* Group the related elements in a layout container. It arranges children vertically, clips overflowing content, applies responsive visibility or layout. */}
          <div className="flex flex-col justify-start items-end flex-grow-0 flex-shrink-0 w-[350px] relative overflow-hidden gap-4">
            <p className="flex-grow-0 flex-shrink-0 text-lg font-medium text-left text-[#191200]">
              Proposed Bid : Rs 50,000
            </p>
            <p className="flex-grow-0 flex-shrink-0 text-base text-left capitalize text-[#656054]">
              Your Asking Price : Rs 60,000
            </p>
          </div>
        </div>
        {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
        <div className="flex justify-end items-center self-stretch flex-grow-0 flex-shrink-0 overflow-hidden gap-6">
          {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, uses rounded corners. */}
          <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 h-10 relative px-2 rounded-[100px] bg-white border border-[#e8e7e6]">
            <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-2">
              <p className="flex-grow-0 flex-shrink-0 text-xs font-medium text-left uppercase text-[#6b510b]">
                Reject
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
                stroke="#8C6A0E"
                stroke-width="1.33333"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, uses rounded corners. */}
          <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 h-10 relative px-2 rounded-[100px] bg-[#ffc019]">
            <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-2">
              <p className="flex-grow-0 flex-shrink-0 text-xs font-medium text-left uppercase text-[#191200]">
                Message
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
                stroke-width="1.33333"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
      {/* Group the related elements in a layout container. It arranges children vertically, clips overflowing content, applies responsive visibility or layout. */}
      <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 overflow-hidden gap-4 p-4 bg-white border-t-0 border-r-0 border-b-[1.5px] border-l-0 border-[#e8e7e6]">
        {/* Group the related elements in a layout container. It arranges children with flexbox, spaces children across the available width, clips overflowing content, applies responsive visibility or layout. */}
        <div className="flex justify-between items-start self-stretch flex-grow-0 flex-shrink-0 overflow-hidden">
          {/* Group the related elements in a layout container. It arranges children with flexbox, clips overflowing content, applies responsive visibility or layout. */}
          <div className="flex justify-start items-start flex-grow-0 flex-shrink-0 w-[550px] overflow-hidden gap-4">
            <div className="flex justify-start items-start flex-grow-0 flex-shrink-0 relative gap-[8.75px]">
              {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
              <svg
                width={70}
                height={70}
                viewBox="0 0 70 70"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="flex-grow-0 flex-shrink-0 w-[70px] h-[70px] relative"
                preserveAspectRatio="xMidYMid meet"
              >
                <circle cx="54.25" cy="64.75" r="5.25" fill="#41B512" />
              </svg>
            </div>
            <div className="flex flex-col justify-start items-start flex-grow-0 flex-shrink-0 overflow-hidden gap-4">
              {/* Group the related elements in a layout container. It arranges children vertically, clips overflowing content, applies responsive visibility or layout. */}
              <div className="flex flex-col justify-start items-start flex-grow-0 flex-shrink-0 relative overflow-hidden gap-2">
                <div className="flex justify-start items-start flex-grow-0 flex-shrink-0 relative">
                  <p className="flex-grow-0 flex-shrink-0 text-lg font-medium text-left text-[#191200]">
                    Hadi Khan
                  </p>
                  <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative overflow-hidden gap-[7.272728443145752px]">
                    {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
                    <svg
                      width={16}
                      height={16}
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="flex-grow-0 flex-shrink-0 w-4 h-4 relative"
                      preserveAspectRatio="xMidYMid meet"
                    >
                      <path
                        d="M7.99998 1.33337C4.31998 1.33337 1.33331 4.32004 1.33331 8.00004C1.33331 11.68 4.31998 14.6667 7.99998 14.6667C11.68 14.6667 14.6666 11.68 14.6666 8.00004C14.6666 4.32004 11.68 1.33337 7.99998 1.33337ZM6.66665 11.3334L3.33331 8.00004L4.27331 7.06004L6.66665 9.44671L11.7266 4.38671L12.6666 5.33337L6.66665 11.3334Z"
                        fill="#328C0E"
                      />
                    </svg>
                  </div>
                </div>
                <p className="flex-grow-0 flex-shrink-0 text-sm text-left capitalize text-[#656054]">
                  Lahore, Pakistan
                </p>
                {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis. */}
                <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2">
                  <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 overflow-hidden gap-[5.617295742034912px]">
                    {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis. */}
                    <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-[2.1287331581115723px]">
                      {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
                      <svg
                        width={11}
                        height={12}
                        viewBox="0 0 11 12"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="flex-grow-0 flex-shrink-0 w-[10.64px] h-[10.64px] relative"
                        preserveAspectRatio="xMidYMid meet"
                      >
                        <g clip-path="url(#clip0_280_48453)">
                          <path
                            d="M5.32182 1.56516L6.69219 4.34138L9.75668 4.7893L7.53925 6.94908L8.06257 10.0003L5.32182 8.55893L2.58108 10.0003L3.10439 6.94908L0.886963 4.7893L3.95145 4.34138L5.32182 1.56516Z"
                            fill="#FFC01A"
                            stroke="#FFC01A"
                            stroke-width="1.33046"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </g>
                        <defs>
                          <clipPath id="clip0_280_48453">
                            <rect
                              width="10.6437"
                              height="10.6437"
                              fill="white"
                              transform="translate(0 0.678162)"
                            />
                          </clipPath>
                        </defs>
                      </svg>
                      {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
                      <svg
                        width={12}
                        height={12}
                        viewBox="0 0 12 12"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="flex-grow-0 flex-shrink-0 w-[10.64px] h-[10.64px] relative"
                        preserveAspectRatio="xMidYMid meet"
                      >
                        <g clip-path="url(#clip0_280_48454)">
                          <path
                            d="M6.09422 1.56516L7.46459 4.34138L10.5291 4.7893L8.31165 6.94908L8.83497 10.0003L6.09422 8.55893L3.35348 10.0003L3.87679 6.94908L1.65936 4.7893L4.72385 4.34138L6.09422 1.56516Z"
                            fill="#FFC01A"
                            stroke="#FFC01A"
                            stroke-width="1.33046"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </g>
                        <defs>
                          <clipPath id="clip0_280_48454">
                            <rect
                              width="10.6437"
                              height="10.6437"
                              fill="white"
                              transform="translate(0.7724 0.678162)"
                            />
                          </clipPath>
                        </defs>
                      </svg>
                      {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
                      <svg
                        width={12}
                        height={12}
                        viewBox="0 0 12 12"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="flex-grow-0 flex-shrink-0 w-[10.64px] h-[10.64px] relative"
                        preserveAspectRatio="xMidYMid meet"
                      >
                        <g clip-path="url(#clip0_280_48455)">
                          <path
                            d="M5.86662 1.56516L7.23699 4.34138L10.3015 4.7893L8.08405 6.94908L8.60737 10.0003L5.86662 8.55893L3.12588 10.0003L3.64919 6.94908L1.43176 4.7893L4.49625 4.34138L5.86662 1.56516Z"
                            fill="#FFC01A"
                            stroke="#FFC01A"
                            stroke-width="1.33046"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </g>
                        <defs>
                          <clipPath id="clip0_280_48455">
                            <rect
                              width="10.6437"
                              height="10.6437"
                              fill="white"
                              transform="translate(0.5448 0.678162)"
                            />
                          </clipPath>
                        </defs>
                      </svg>
                      {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
                      <svg
                        width={11}
                        height={12}
                        viewBox="0 0 11 12"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="flex-grow-0 flex-shrink-0 w-[10.64px] h-[10.64px] relative"
                        preserveAspectRatio="xMidYMid meet"
                      >
                        <g clip-path="url(#clip0_280_48456)">
                          <path
                            d="M5.63902 1.56516L7.00939 4.34138L10.0739 4.7893L7.85645 6.94908L8.37977 10.0003L5.63902 8.55893L2.89828 10.0003L3.42159 6.94908L1.20416 4.7893L4.26865 4.34138L5.63902 1.56516Z"
                            fill="#FFC01A"
                            stroke="#FFC01A"
                            stroke-width="1.33046"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </g>
                        <defs>
                          <clipPath id="clip0_280_48456">
                            <rect
                              width="10.6437"
                              height="10.6437"
                              fill="white"
                              transform="translate(0.3172 0.678162)"
                            />
                          </clipPath>
                        </defs>
                      </svg>
                      {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
                      <svg
                        width={11}
                        height={12}
                        viewBox="0 0 11 12"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="flex-grow-0 flex-shrink-0 w-[10.64px] h-[10.64px] relative"
                        preserveAspectRatio="xMidYMid meet"
                      >
                        <g clip-path="url(#clip0_280_48457)">
                          <path
                            d="M5.41142 1.56516L6.78179 4.34138L9.84628 4.7893L7.62885 6.94908L8.15217 10.0003L5.41142 8.55893L2.67068 10.0003L3.19399 6.94908L0.976562 4.7893L4.04105 4.34138L5.41142 1.56516Z"
                            fill="#FFC01A"
                            stroke="#FFC01A"
                            stroke-width="1.33046"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </g>
                        <defs>
                          <clipPath id="clip0_280_48457">
                            <rect
                              width="10.6437"
                              height="10.6437"
                              fill="white"
                              transform="translate(0.0895996 0.678162)"
                            />
                          </clipPath>
                        </defs>
                      </svg>
                    </div>
                  </div>
                  <p className="flex-grow-0 flex-shrink-0 w-[100px] text-[10px] text-left capitalize text-[#656054]">
                    based on 3 ratings
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* Group the related elements in a layout container. It arranges children vertically, clips overflowing content, applies responsive visibility or layout. */}
          <div className="flex flex-col justify-start items-end flex-grow-0 flex-shrink-0 w-[350px] relative overflow-hidden gap-4">
            <p className="flex-grow-0 flex-shrink-0 text-lg font-medium text-left text-[#191200]">
              Proposed Bid : Rs 50,000
            </p>
            <p className="flex-grow-0 flex-shrink-0 text-base text-left capitalize text-[#656054]">
              Your Asking Price : Rs 60,000
            </p>
          </div>
        </div>
        {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
        <div className="flex justify-end items-center self-stretch flex-grow-0 flex-shrink-0 overflow-hidden gap-6">
          {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, uses rounded corners. */}
          <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 h-10 relative px-2 rounded-[100px] bg-white border border-[#e8e7e6]">
            <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-2">
              <p className="flex-grow-0 flex-shrink-0 text-xs font-medium text-left uppercase text-[#6b510b]">
                Reject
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
                stroke="#8C6A0E"
                stroke-width="1.33333"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, uses rounded corners. */}
          <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 h-10 relative px-2 rounded-[100px] bg-[#ffc019]">
            <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-2">
              <p className="flex-grow-0 flex-shrink-0 text-xs font-medium text-left uppercase text-[#191200]">
                Message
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
                stroke-width="1.33333"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
      {/* Group the related elements in a layout container. It arranges children vertically, clips overflowing content, applies responsive visibility or layout. */}
      <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 overflow-hidden gap-4 p-4 bg-white border-t-0 border-r-0 border-b-[1.5px] border-l-0 border-[#e8e7e6]">
        {/* Group the related elements in a layout container. It arranges children with flexbox, spaces children across the available width, clips overflowing content, applies responsive visibility or layout. */}
        <div className="flex justify-between items-start self-stretch flex-grow-0 flex-shrink-0 overflow-hidden">
          {/* Group the related elements in a layout container. It arranges children with flexbox, clips overflowing content, applies responsive visibility or layout. */}
          <div className="flex justify-start items-start flex-grow-0 flex-shrink-0 w-[550px] overflow-hidden gap-4">
            <div className="flex justify-start items-start flex-grow-0 flex-shrink-0 relative gap-[8.75px]">
              <div className="flex-grow-0 flex-shrink-0 w-[70px] h-[70px] relative" />
            </div>
            <div className="flex flex-col justify-start items-start flex-grow-0 flex-shrink-0 overflow-hidden gap-4">
              {/* Group the related elements in a layout container. It arranges children vertically, clips overflowing content, applies responsive visibility or layout. */}
              <div className="flex flex-col justify-start items-start flex-grow-0 flex-shrink-0 relative overflow-hidden gap-2">
                <div className="flex justify-start items-start flex-grow-0 flex-shrink-0 relative">
                  <p className="flex-grow-0 flex-shrink-0 text-lg font-medium text-left text-[#191200]">
                    Hadi Khan
                  </p>
                  <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative overflow-hidden gap-[7.272728443145752px]">
                    {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
                    <svg
                      width={16}
                      height={16}
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="flex-grow-0 flex-shrink-0 w-4 h-4 relative"
                      preserveAspectRatio="xMidYMid meet"
                    >
                      <path
                        d="M7.99998 1.33337C4.31998 1.33337 1.33331 4.32003 1.33331 8.00003C1.33331 11.68 4.31998 14.6667 7.99998 14.6667C11.68 14.6667 14.6666 11.68 14.6666 8.00003C14.6666 4.32003 11.68 1.33337 7.99998 1.33337ZM6.66665 11.3334L3.33331 8.00003L4.27331 7.06003L6.66665 9.4467L11.7266 4.3867L12.6666 5.33337L6.66665 11.3334Z"
                        fill="#328C0E"
                      />
                    </svg>
                  </div>
                </div>
                <p className="flex-grow-0 flex-shrink-0 text-sm text-left capitalize text-[#656054]">
                  Lahore, Pakistan
                </p>
                {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis. */}
                <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2">
                  <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 overflow-hidden gap-[5.617295742034912px]">
                    {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis. */}
                    <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-[2.1287331581115723px]">
                      <div className="flex-grow-0 flex-shrink-0 w-[10.64px] h-[10.64px] relative" />
                      <div className="flex-grow-0 flex-shrink-0 w-[10.64px] h-[10.64px] relative" />
                      <div className="flex-grow-0 flex-shrink-0 w-[10.64px] h-[10.64px] relative" />
                      <div className="flex-grow-0 flex-shrink-0 w-[10.64px] h-[10.64px] relative" />
                      <div className="flex-grow-0 flex-shrink-0 w-[10.64px] h-[10.64px] relative" />
                    </div>
                  </div>
                  <p className="flex-grow-0 flex-shrink-0 w-[100px] text-[10px] text-left capitalize text-[#656054]">
                    based on 3 ratings
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* Group the related elements in a layout container. It arranges children vertically, clips overflowing content, applies responsive visibility or layout. */}
          <div className="flex flex-col justify-start items-end flex-grow-0 flex-shrink-0 w-[350px] relative overflow-hidden gap-4">
            <p className="flex-grow-0 flex-shrink-0 text-lg font-medium text-left text-[#191200]">
              Proposed Bid : Rs 50,000
            </p>
            <p className="flex-grow-0 flex-shrink-0 text-base text-left capitalize text-[#656054]">
              Your Asking Price : Rs 60,000
            </p>
          </div>
        </div>
        {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
        <div className="flex justify-end items-center self-stretch flex-grow-0 flex-shrink-0 overflow-hidden gap-6">
          {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, uses rounded corners. */}
          <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 h-10 relative px-2 rounded-[100px] bg-white border border-[#e8e7e6]">
            <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-2">
              <p className="flex-grow-0 flex-shrink-0 text-xs font-medium text-left uppercase text-[#6b510b]">
                Reject
              </p>
            </div>
            <div className="flex-grow-0 flex-shrink-0 w-4 h-4 relative" />
          </div>
          {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, uses rounded corners. */}
          <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 h-10 relative px-2 rounded-[100px] bg-[#ffc019]">
            <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-2">
              <p className="flex-grow-0 flex-shrink-0 text-xs font-medium text-left uppercase text-[#191200]">
                Message
              </p>
            </div>
            <div className="flex-grow-0 flex-shrink-0 w-4 h-4 relative" />
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
  )
}

// Export BidDetails as the default value of this module.
export default BidDetails;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - STATIC BID HISTORY
// ------------------------------------------------------------
// Fixed rows are rendered without calling the user bids endpoint.
//
// ISSUE 2 - BID ACTIONS
// ------------------------------------------------------------
// Visible action controls are not connected to actual update or cancellation
// requests.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
