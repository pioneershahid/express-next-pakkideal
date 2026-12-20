// Purpose. Presents the profile dashboard home panel.
import React from 'react'

// Define the Home React component. It returns the interface rendered by its caller.
const Home = () => {
  // The JSX arranges overview sections and the dashboard's account or listing cards.
  return (
    <div className="flex flex-col justify-start items-start self-stretch flex-grow overflow-hidden gap-8 pl-6 pr-10 pt-10 bg-white">
  <div className="flex justify-start items-center self-stretch flex-grow-0 flex-shrink-0 gap-2.5">
    <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative">
      <p className="flex-grow-0 flex-shrink-0 text-2xl font-medium text-left capitalize text-black">
        Home
      </p>
    </div>
  </div>
  {/* Group the related elements in a layout container. It arranges children vertically, clips overflowing content, applies responsive visibility or layout. */}
  <div className="flex flex-col justify-start items-start self-stretch flex-grow overflow-hidden gap-8">
    <div className="flex justify-start items-start self-stretch flex-grow-0 flex-shrink-0 h-[270px] gap-8">
      {/* Group the related elements in a layout container. It arranges children vertically, uses rounded corners. */}
      <div
        className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 w-[300px] gap-8 p-4 rounded-2xl bg-white border-[0.8px] border-[#e8e7e6]"
        style={{ boxShadow: "0px 5px 14px 1px rgba(153,153,153,0.25)" }}
      >
        <div className="flex justify-center items-center flex-grow-0 flex-shrink-0 relative gap-2.5 p-2 rounded-[10px] bg-[#efffd6]">
          {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
          <svg
            width={48}
            height={48}
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="flex-grow-0 flex-shrink-0 w-12 h-12 relative"
            preserveAspectRatio="xMidYMid meet"
          >
            <path
              d="M6.40114 25.5688C5.86628 24.5908 5.86629 23.4089 6.40116 22.4309C9.80001 16.2161 16.4067 12 23.9999 12C31.5933 12 38.2001 16.2162 41.5989 22.4312C42.1337 23.4092 42.1337 24.5911 41.5988 25.5691C38.2 31.784 31.5933 36 24.0001 36C16.4067 36 9.79994 31.7838 6.40114 25.5688Z"
              stroke="#008A4F"
              stroke-width="3.5"
            />
            <circle cx={24} cy={24} r={6} stroke="#008A4F" stroke-width="3.5" />
          </svg>
        </div>
        <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative gap-4">
          <p className="flex-grow-0 flex-shrink-0 text-[10px] text-left uppercase text-[#474133]">
            Recent Views
          </p>
          <p className="self-stretch flex-grow-0 flex-shrink-0 w-[268px] text-[34px] font-medium text-left capitalize text-[#191200]">
            2,000+ Views
          </p>
          <p className="self-stretch flex-grow-0 flex-shrink-0 w-[268px] text-sm text-left capitalize text-[#656054]">
            Across all ads posted
          </p>
        </div>
      </div>
      {/* Group the related elements in a layout container. It arranges children vertically, uses rounded corners. */}
      <div
        className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 w-[300px] gap-8 p-4 rounded-2xl bg-white border-[0.8px] border-[#e8e7e6]"
        style={{ boxShadow: "0px 5px 14px 1px rgba(153,153,153,0.25)" }}
      >
        <div className="flex justify-center items-center flex-grow-0 flex-shrink-0 w-16 h-16 relative gap-2.5 p-2 rounded-[10px] bg-[#ffffd6]">
          {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
          <svg
            width={32}
            height={32}
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="flex-grow-0 flex-shrink-0 w-8 h-8 relative"
            preserveAspectRatio="xMidYMid meet"
          >
            <path
              d="M16.0001 2.66699L20.1201 11.0137L29.3334 12.3603L22.6667 18.8537L24.2401 28.027L16.0001 23.6937L7.76008 28.027L9.33341 18.8537L2.66675 12.3603L11.8801 11.0137L16.0001 2.66699Z"
              stroke="#B9BA00"
              stroke-width="3.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
        <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative gap-4">
          <p className="flex-grow-0 flex-shrink-0 text-[10px] text-left uppercase text-[#474133]">
            Total ReViews
          </p>
          <p className="self-stretch flex-grow-0 flex-shrink-0 w-[268px] text-[34px] font-medium text-left capitalize text-[#191200]">
            3.75 Star Rating
          </p>
          <p className="self-stretch flex-grow-0 flex-shrink-0 w-[268px] text-sm text-left capitalize text-[#656054]">
            From 30+ reviews across all products listed
          </p>
        </div>
      </div>
    </div>
    {/* Group the related elements in a layout container. It arranges children vertically, clips overflowing content, applies responsive visibility or layout. */}
    <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-8">
      <p className="flex-grow-0 flex-shrink-0 text-2xl text-left capitalize text-black">
        Latest Bids On Your Products
      </p>
      {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
      <div className="flex justify-start items-center self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-6">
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
    </div>
    {/* Group the related elements in a layout container. It arranges children vertically, clips overflowing content, applies responsive visibility or layout. */}
    <div className="flex flex-col justify-start items-start self-stretch flex-grow overflow-hidden gap-6">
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
                        <g clip-path="url(#clip0_280_48306)">
                          <path
                            d="M5.32182 1.56519L6.69219 4.34141L9.75668 4.78933L7.53925 6.94911L8.06257 10.0003L5.32182 8.55896L2.58108 10.0003L3.10439 6.94911L0.886963 4.78933L3.95145 4.34141L5.32182 1.56519Z"
                            fill="#FFC01A"
                            stroke="#FFC01A"
                            stroke-width="1.33046"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </g>
                        <defs>
                          <clipPath id="clip0_280_48306">
                            <rect
                              width="10.6437"
                              height="10.6437"
                              fill="white"
                              transform="translate(0 0.678223)"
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
                        <g clip-path="url(#clip0_280_48307)">
                          <path
                            d="M6.09422 1.56519L7.46459 4.34141L10.5291 4.78933L8.31165 6.94911L8.83497 10.0003L6.09422 8.55896L3.35348 10.0003L3.87679 6.94911L1.65936 4.78933L4.72385 4.34141L6.09422 1.56519Z"
                            fill="#FFC01A"
                            stroke="#FFC01A"
                            stroke-width="1.33046"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </g>
                        <defs>
                          <clipPath id="clip0_280_48307">
                            <rect
                              width="10.6437"
                              height="10.6437"
                              fill="white"
                              transform="translate(0.7724 0.678223)"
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
                        <g clip-path="url(#clip0_280_48308)">
                          <path
                            d="M5.86662 1.56519L7.23699 4.34141L10.3015 4.78933L8.08405 6.94911L8.60737 10.0003L5.86662 8.55896L3.12588 10.0003L3.64919 6.94911L1.43176 4.78933L4.49625 4.34141L5.86662 1.56519Z"
                            fill="#FFC01A"
                            stroke="#FFC01A"
                            stroke-width="1.33046"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </g>
                        <defs>
                          <clipPath id="clip0_280_48308">
                            <rect
                              width="10.6437"
                              height="10.6437"
                              fill="white"
                              transform="translate(0.5448 0.678223)"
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
                        <g clip-path="url(#clip0_280_48309)">
                          <path
                            d="M5.63902 1.56519L7.00939 4.34141L10.0739 4.78933L7.85645 6.94911L8.37977 10.0003L5.63902 8.55896L2.89828 10.0003L3.42159 6.94911L1.20416 4.78933L4.26865 4.34141L5.63902 1.56519Z"
                            fill="#FFC01A"
                            stroke="#FFC01A"
                            stroke-width="1.33046"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </g>
                        <defs>
                          <clipPath id="clip0_280_48309">
                            <rect
                              width="10.6437"
                              height="10.6437"
                              fill="white"
                              transform="translate(0.3172 0.678223)"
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
                        <g clip-path="url(#clip0_280_48310)">
                          <path
                            d="M5.41142 1.56519L6.78179 4.34141L9.84628 4.78933L7.62885 6.94911L8.15217 10.0003L5.41142 8.55896L2.67068 10.0003L3.19399 6.94911L0.976562 4.78933L4.04105 4.34141L5.41142 1.56519Z"
                            fill="#FFC01A"
                            stroke="#FFC01A"
                            stroke-width="1.33046"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </g>
                        <defs>
                          <clipPath id="clip0_280_48310">
                            <rect
                              width="10.6437"
                              height="10.6437"
                              fill="white"
                              transform="translate(0.0895996 0.678223)"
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

// Export Home as the default value of this module.
export default Home;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - STATIC PROFILE DASHBOARD
// ------------------------------------------------------------
// Fixed account and listing summaries do not represent actual signed-in user
// data.
//
// ISSUE 2 - REPEATED MOCK MARKUP
// ------------------------------------------------------------
// Once data is available, render cards from the records using stable IDs.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
