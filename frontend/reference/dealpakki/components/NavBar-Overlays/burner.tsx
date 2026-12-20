// Purpose. Holds standalone ad dialog mockup markup.
// The top-level JSX sketches an overlay, heading, and form layout without exporting the active ad flow.
<div className="w-[1512px] h-[982px] relative">
  <div className="flex justify-center items-center w-[1512px] h-[982px] absolute left-0 top-0 overflow-hidden gap-2.5 px-[450px] py-[210px] bg-[#47412f]/[0.65] backdrop-blur-[10px]">
    {/* Group the related elements in a layout container. It arranges children vertically, clips overflowing content, uses rounded corners, applies responsive visibility or layout. */}
    <div className="flex flex-col justify-start items-start flex-grow overflow-hidden rounded-[40px] bg-white">
      {/* Group the related elements in a layout container. It arranges children with flexbox, spaces children across the available width, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
      <div className="flex justify-between items-center self-stretch flex-grow-0 flex-shrink-0 h-20 relative overflow-hidden px-10 py-4 bg-white border-t-0 border-r-0 border-b border-l-0 border-[#e8e7e6]">
        <p className="flex-grow-0 flex-shrink-0 text-2xl text-left capitalize text-[#191200]">
          Place Ad
        </p>
        <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 h-10 px-2 rounded-[100px] bg-white">
          <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-0.5">
            {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
            <svg
              width={20}
              height={21}
              viewBox="0 0 20 21"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="flex-grow-0 flex-shrink-0 w-5 h-5 relative"
              preserveAspectRatio="none"
            >
              <path
                d="M15 5.5L5 15.5M5 5.5L15 15.5"
                stroke="#6B510B"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
      <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 overflow-hidden gap-2.5 p-10 bg-white">
        {/* Group the related elements in a layout container. It arranges children vertically, aligns items on the cross axis. */}
        <div className="flex flex-col justify-center items-center self-stretch flex-grow-0 flex-shrink-0 relative gap-10 p-2">
          <p className="flex-grow-0 flex-shrink-0 text-xs text-left capitalize text-[#95928a]">
            Step 3 0f 3
          </p>
          {/* Group the related elements in a layout container. It arranges children vertically, aligns items on the cross axis. */}
          <div className="flex flex-col justify-center items-center flex-grow-0 flex-shrink-0 relative gap-2.5">
            <p className="flex-grow-0 flex-shrink-0 text-left capitalize">
              <span className="flex-grow-0 flex-shrink-0 text-xl font-medium text-left capitalize text-[#191200]">
                Accepting Exchange Offers?{" "}
              </span>
              <span className="flex-grow-0 flex-shrink-0 text-xs text-left capitalize text-[#656054]">
                [OPTIONAL]
              </span>
            </p>
            <p className="flex-grow-0 flex-shrink-0 text-sm text-left capitalize text-[#656054]">
              Are you open to accept exchange offer for your ad?
            </p>
          </div>
          {/* Group the related elements in a layout container. It arranges children vertically, clips overflowing content, applies responsive visibility or layout. */}
          <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 h-[462px] overflow-hidden gap-10 px-2.5 py-6">
            <div className="flex justify-start items-start flex-grow-0 flex-shrink-0 relative gap-2">
              <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 w-9 h-5 relative overflow-hidden p-0.5 rounded-xl bg-[#b8b6b0]">
                {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
                <svg
                  width={21}
                  height={21}
                  viewBox="0 0 21 21"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="flex-grow-0 flex-shrink-0"
                  preserveAspectRatio="xMidYMid meet"
                >
                  <g filter="url(#filter0_dd_207_15901)">
                    <circle cx={10} cy="10.5" r={8} fill="white" />
                  </g>
                  <defs>
                    <filter
                      id="filter0_dd_207_15901"
                      x={-1}
                      y="0.5"
                      width={22}
                      height={22}
                      filterUnits="userSpaceOnUse"
                      color-interpolation-filters="sRGB"
                    >
                      <feFlood flood-opacity={0} result="BackgroundImageFix" />
                      <feColorMatrix
                        in="SourceAlpha"
                        type="matrix"
                        values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                        result="hardAlpha"
                      />
                      <feOffset dy={1} />
                      <feGaussianBlur stdDeviation={1} />
                      <feColorMatrix
                        type="matrix"
                        values="0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.06 0"
                      />
                      <feBlend
                        mode="normal"
                        in2="BackgroundImageFix"
                        result="effect1_dropShadow_207_15901"
                      />
                      <feColorMatrix
                        in="SourceAlpha"
                        type="matrix"
                        values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                        result="hardAlpha"
                      />
                      <feOffset dy={1} />
                      <feGaussianBlur stdDeviation="1.5" />
                      <feColorMatrix
                        type="matrix"
                        values="0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.1 0"
                      />
                      <feBlend
                        mode="normal"
                        in2="effect1_dropShadow_207_15901"
                        result="effect2_dropShadow_207_15901"
                      />
                      <feBlend
                        mode="normal"
                        in="SourceGraphic"
                        in2="effect2_dropShadow_207_15901"
                        result="shape"
                      />
                    </filter>
                  </defs>
                </svg>
              </div>
              <p className="flex-grow-0 flex-shrink-0 text-sm text-left capitalize text-[#191200]">
                Allow exchange offers
              </p>
            </div>
            <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 gap-2.5 rounded-[10px]">
              <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative gap-2.5">
                <p className="flex-grow-0 flex-shrink-0 text-sm text-left capitalize text-[#171000]">
                  Exchange requirements
                </p>
                <div className="flex justify-start items-start self-stretch flex-grow-0 flex-shrink-0 h-[138px] relative gap-2.5 pl-[15px] pr-[75px] py-4 rounded-[20px] bg-white border border-[#e8e7e6]">
                  <p className="flex-grow w-[406px] text-xs text-left capitalize text-[#b8b6b0]">
                    Type something...
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* Group the related elements in a layout container. It arranges children with flexbox, spaces children across the available width, clips overflowing content, applies responsive visibility or layout. */}
          <div className="flex justify-between items-start self-stretch flex-grow-0 flex-shrink-0 h-10 overflow-hidden px-2.5">
            {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, uses rounded corners. */}
            <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 h-10 relative px-2 rounded-[100px] bg-white border border-[#e8e7e6]">
              {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
              <svg
                width={16}
                height={17}
                viewBox="0 0 16 17"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="flex-grow-0 flex-shrink-0 w-4 h-4 relative"
                preserveAspectRatio="none"
              >
                <path
                  d="M10 12.5L6 8.5L10 4.5"
                  stroke="#8C6A0E"
                  stroke-width="1.33333"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-2">
                <p className="flex-grow-0 flex-shrink-0 text-xs font-medium text-left uppercase text-[#6b510b]">
                  Prev Step
                </p>
              </div>
            </div>
            {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, uses rounded corners. */}
            <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 h-10 relative px-2 rounded-[100px] bg-[#ffc019]">
              <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-2">
                <p className="flex-grow-0 flex-shrink-0 text-xs font-medium text-left uppercase text-[#191200]">
                  Post ad
                </p>
              </div>
              {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
              <svg
                width={16}
                height={17}
                viewBox="0 0 16 17"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="flex-grow-0 flex-shrink-0 w-4 h-4 relative"
                preserveAspectRatio="none"
              >
                <path
                  d="M6 12.5L10 8.5L6 4.5"
                  stroke="#191200"
                  stroke-width="1.33333"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - UNUSED MOCKUP
// ------------------------------------------------------------
// Standalone JSX is not exported as an active workflow; AdIndex is the active
// dialog.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
