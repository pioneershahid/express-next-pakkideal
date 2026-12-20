// Purpose. Presents the listing management screen.
// This file does not load the user's actual records.
import React from 'react'

// Define the Listings React component. It returns the interface rendered by its caller.
const Listings = () => {
  // Static JSX groups tabs or listing sections, repeated card markup, and their action controls.
  return (
    <div className="flex flex-col justify-start items-start self-stretch flex-grow overflow-hidden gap-8 pl-6 pr-10 pt-10 bg-white">
  {/* Group the related elements in a layout container. It arranges children with flexbox, spaces children across the available width, aligns items on the cross axis. */}
  <div className="flex justify-between items-center self-stretch flex-grow-0 flex-shrink-0">
    <div className="flex flex-col justify-center items-start self-stretch flex-grow-0 flex-shrink-0 relative">
      <p className="flex-grow-0 flex-shrink-0 text-2xl font-medium text-left capitalize text-black">
        Manage Listing
      </p>
    </div>
    {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, uses rounded corners. */}
    <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 h-10 relative px-2 rounded-[100px] bg-[#ffc019]">
      <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-2">
        <p className="flex-grow-0 flex-shrink-0 text-xs font-medium text-left uppercase text-[#191200]">
          Add New Product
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
  {/* Group the related elements in a layout container. It arranges children vertically, aligns items on the cross axis. */}
  <div className="flex flex-col justify-start items-center self-stretch flex-grow gap-8">
    {/* Group the related elements in a layout container. It arranges children with flexbox, clips overflowing content, uses rounded corners, applies responsive visibility or layout. */}
    <div className="flex justify-start items-start self-stretch flex-grow-0 flex-shrink-0 overflow-hidden rounded-[10px] bg-white border border-[#e8e7e6]">
      {/* Group the related elements in a layout container. It arranges children vertically, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
      <div className="flex flex-col justify-center items-center flex-grow overflow-hidden bg-white">
        <div className="flex justify-start items-center self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-2.5 pl-10 pr-2.5 py-4 bg-white">
          <p className="flex-grow-0 flex-shrink-0 text-lg font-medium text-left text-[#191200]">
            Product
          </p>
        </div>
        <div className="flex flex-col justify-center items-start self-stretch flex-grow-0 flex-shrink-0 h-20 overflow-hidden gap-5 px-5 bg-[#fffcf5]">
          {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
          <div className="flex justify-start items-center self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-5 p-5">
            <div className="flex-grow-0 flex-shrink-0 w-[50px] h-[50px] relative overflow-hidden rounded-[10px]">
              <div className="w-[50px] h-[50px] absolute left-[-1px] top-[-1px]" />
            </div>
            <p className="flex-grow-0 flex-shrink-0 text-base text-left capitalize text-[#112138]">
              Samsung S20FE 128
            </p>
          </div>
        </div>
        <div className="flex flex-col justify-center items-start self-stretch flex-grow-0 flex-shrink-0 h-20 overflow-hidden gap-5 px-5 bg-white">
          {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
          <div className="flex justify-start items-center self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-5 p-5">
            <div className="flex-grow-0 flex-shrink-0 w-[50px] h-[50px] relative overflow-hidden rounded-[10px]">
              <div className="w-[50px] h-[50px] absolute left-[-1px] top-[-1px]" />
            </div>
            <p className="flex-grow-0 flex-shrink-0 text-base text-left capitalize text-[#112138]">
              Samsung S20FE 128
            </p>
          </div>
        </div>
        <div className="flex flex-col justify-center items-start self-stretch flex-grow-0 flex-shrink-0 h-20 overflow-hidden gap-5 px-5 bg-[#fffcf5]">
          {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
          <div className="flex justify-start items-center self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-5 p-5">
            <div className="flex-grow-0 flex-shrink-0 w-[50px] h-[50px] relative overflow-hidden rounded-[10px]">
              <div className="w-[50px] h-[50px] absolute left-[-1px] top-[-1px]" />
            </div>
            <p className="flex-grow-0 flex-shrink-0 text-base text-left capitalize text-[#112138]">
              Samsung S20FE 128
            </p>
          </div>
        </div>
        <div className="flex flex-col justify-center items-start self-stretch flex-grow-0 flex-shrink-0 h-20 overflow-hidden gap-5 px-5 bg-white">
          {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
          <div className="flex justify-start items-center self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-5 p-5">
            <div className="flex-grow-0 flex-shrink-0 w-[50px] h-[50px] relative overflow-hidden rounded-[10px]">
              <div className="w-[50px] h-[50px] absolute left-[-1px] top-[-1px]" />
            </div>
            <p className="flex-grow-0 flex-shrink-0 text-base text-left capitalize text-[#112138]">
              Samsung S20FE 128
            </p>
          </div>
        </div>
        <div className="flex flex-col justify-center items-start self-stretch flex-grow-0 flex-shrink-0 h-20 overflow-hidden gap-5 px-5 bg-[#fffcf5]">
          {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
          <div className="flex justify-start items-center self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-5 p-5">
            <div className="flex-grow-0 flex-shrink-0 w-[50px] h-[50px] relative overflow-hidden rounded-[10px]">
              <div className="w-[50px] h-[50px] absolute left-[-1px] top-[-1px]" />
            </div>
            <p className="flex-grow-0 flex-shrink-0 text-base text-left capitalize text-[#112138]">
              Samsung S20FE 128
            </p>
          </div>
        </div>
      </div>
      {/* Group the related elements in a layout container. It arranges children vertically, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
      <div className="flex flex-col justify-start items-center flex-grow-0 flex-shrink-0 overflow-hidden bg-white">
        <div className="flex justify-center items-center self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-2.5 px-10 py-4 bg-white">
          <p className="flex-grow-0 flex-shrink-0 text-lg font-medium text-left text-[#191200]">
            Views
          </p>
        </div>
        <div className="flex flex-col justify-center items-center flex-grow-0 flex-shrink-0 h-20 relative overflow-hidden gap-5 px-10 bg-[#fffcf5]">
          <p className="flex-grow-0 flex-shrink-0 text-base text-left capitalize text-black">
            350+ Views
          </p>
        </div>
        <div className="flex flex-col justify-center items-center flex-grow-0 flex-shrink-0 h-20 relative overflow-hidden gap-5 px-10 bg-white">
          <p className="flex-grow-0 flex-shrink-0 text-base text-left capitalize text-black">
            350+ Views
          </p>
        </div>
        <div className="flex flex-col justify-center items-center flex-grow-0 flex-shrink-0 h-20 relative overflow-hidden gap-5 px-10 bg-[#fffcf5]">
          <p className="flex-grow-0 flex-shrink-0 text-base text-left capitalize text-black">
            350+ Views
          </p>
        </div>
        <div className="flex flex-col justify-center items-center flex-grow-0 flex-shrink-0 h-20 relative overflow-hidden gap-5 px-10 bg-white">
          <p className="flex-grow-0 flex-shrink-0 text-base text-left capitalize text-black">
            350+ Views
          </p>
        </div>
        <div className="flex flex-col justify-center items-center flex-grow-0 flex-shrink-0 h-20 relative overflow-hidden gap-5 px-10 bg-[#fffcf5]">
          <p className="flex-grow-0 flex-shrink-0 text-base text-left capitalize text-black">
            350+ Views
          </p>
        </div>
      </div>
      {/* Group the related elements in a layout container. It arranges children vertically, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
      <div className="flex flex-col justify-start items-center flex-grow-0 flex-shrink-0 overflow-hidden bg-white">
        <div className="flex justify-center items-center self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-2.5 px-10 py-4 bg-white">
          <p className="flex-grow-0 flex-shrink-0 text-lg font-medium text-left text-[#191200]">
            Bids
          </p>
        </div>
        <div className="flex flex-col justify-center items-center flex-grow-0 flex-shrink-0 h-20 overflow-hidden gap-5 px-10 bg-[#fffcf5]">
          {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, uses rounded corners. */}
          <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 h-10 relative px-2 rounded-[100px]">
            <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5">
              <p className="flex-grow-0 flex-shrink-0 text-base font-medium text-left capitalize text-[#6b510b]">
                20 Bids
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
        <div className="flex flex-col justify-center items-center flex-grow-0 flex-shrink-0 h-20 overflow-hidden gap-5 px-10 bg-white">
          {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, uses rounded corners. */}
          <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 h-10 relative px-2 rounded-[100px]">
            <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5">
              <p className="flex-grow-0 flex-shrink-0 text-base font-medium text-left capitalize text-[#6b510b]">
                20 Bids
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
        <div className="flex flex-col justify-center items-center flex-grow-0 flex-shrink-0 h-20 overflow-hidden gap-5 px-10 bg-[#fffcf5]">
          {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, uses rounded corners. */}
          <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 h-10 relative px-2 rounded-[100px]">
            <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5">
              <p className="flex-grow-0 flex-shrink-0 text-base font-medium text-left capitalize text-[#6b510b]">
                20 Bids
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
        <div className="flex flex-col justify-center items-center flex-grow-0 flex-shrink-0 h-20 overflow-hidden gap-5 px-10 bg-[#fffcf5]">
          {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, uses rounded corners. */}
          <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 h-10 relative px-2 rounded-[100px]">
            <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5">
              <p className="flex-grow-0 flex-shrink-0 text-base font-medium text-left capitalize text-[#6b510b]">
                20 Bids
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
        <div className="flex flex-col justify-center items-center flex-grow-0 flex-shrink-0 h-20 overflow-hidden gap-5 px-10 bg-white">
          {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, uses rounded corners. */}
          <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 h-10 relative px-2 rounded-[100px]">
            <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5">
              <p className="flex-grow-0 flex-shrink-0 text-base font-medium text-left capitalize text-[#6b510b]">
                20 Bids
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
      {/* Group the related elements in a layout container. It arranges children vertically, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
      <div className="flex flex-col justify-start items-center flex-grow-0 flex-shrink-0 overflow-hidden bg-white">
        <div className="flex justify-center items-center self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-2.5 px-10 py-4 bg-white">
          <p className="flex-grow-0 flex-shrink-0 text-lg font-medium text-left text-[#191200]">
            Visible
          </p>
        </div>
        <div className="flex flex-col justify-center items-center self-stretch flex-grow-0 flex-shrink-0 h-20 overflow-hidden gap-5 px-10 bg-[#fffcf5]">
          <div className="flex flex-col justify-start items-start flex-grow-0 flex-shrink-0 gap-2.5">
            <div className="flex justify-end items-center flex-grow-0 flex-shrink-0 w-9 h-5 relative overflow-hidden p-0.5 rounded-xl bg-[#ffc019]">
              {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
              <svg
                width={22}
                height={20}
                viewBox="0 0 22 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="flex-grow-0 flex-shrink-0"
                preserveAspectRatio="xMidYMid meet"
              >
                <g filter="url(#filter0_dd_305_42152)">
                  <circle cx="11.5" cy={10} r={8} fill="white" />
                </g>
                <defs>
                  <filter
                    id="filter0_dd_305_42152"
                    x="0.5"
                    y={0}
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
                      result="effect1_dropShadow_305_42152"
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
                      in2="effect1_dropShadow_305_42152"
                      result="effect2_dropShadow_305_42152"
                    />
                    <feBlend
                      mode="normal"
                      in="SourceGraphic"
                      in2="effect2_dropShadow_305_42152"
                      result="shape"
                    />
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-center items-center self-stretch flex-grow-0 flex-shrink-0 h-20 overflow-hidden gap-5 px-10 bg-white">
          <div className="flex flex-col justify-start items-start flex-grow-0 flex-shrink-0 gap-2.5">
            <div className="flex justify-end items-center flex-grow-0 flex-shrink-0 w-9 h-5 relative overflow-hidden p-0.5 rounded-xl bg-[#ffc019]">
              {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
              <svg
                width={22}
                height={20}
                viewBox="0 0 22 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="flex-grow-0 flex-shrink-0"
                preserveAspectRatio="xMidYMid meet"
              >
                <g filter="url(#filter0_dd_305_40012)">
                  <circle cx="11.5" cy={10} r={8} fill="white" />
                </g>
                <defs>
                  <filter
                    id="filter0_dd_305_40012"
                    x="0.5"
                    y={0}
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
                      result="effect1_dropShadow_305_40012"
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
                      in2="effect1_dropShadow_305_40012"
                      result="effect2_dropShadow_305_40012"
                    />
                    <feBlend
                      mode="normal"
                      in="SourceGraphic"
                      in2="effect2_dropShadow_305_40012"
                      result="shape"
                    />
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-center items-center self-stretch flex-grow-0 flex-shrink-0 h-20 overflow-hidden gap-5 px-10 bg-[#fffcf5]">
          <div className="flex flex-col justify-start items-start flex-grow-0 flex-shrink-0 gap-2.5">
            <div className="flex justify-end items-center flex-grow-0 flex-shrink-0 w-9 h-5 relative overflow-hidden p-0.5 rounded-xl bg-[#ffc019]">
              {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
              <svg
                width={22}
                height={20}
                viewBox="0 0 22 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="flex-grow-0 flex-shrink-0"
                preserveAspectRatio="xMidYMid meet"
              >
                <g filter="url(#filter0_dd_305_42159)">
                  <circle cx="11.5" cy={10} r={8} fill="white" />
                </g>
                <defs>
                  <filter
                    id="filter0_dd_305_42159"
                    x="0.5"
                    y={0}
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
                      result="effect1_dropShadow_305_42159"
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
                      in2="effect1_dropShadow_305_42159"
                      result="effect2_dropShadow_305_42159"
                    />
                    <feBlend
                      mode="normal"
                      in="SourceGraphic"
                      in2="effect2_dropShadow_305_42159"
                      result="shape"
                    />
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-center items-center self-stretch flex-grow-0 flex-shrink-0 h-20 overflow-hidden gap-5 px-10 bg-[#fffcf5]">
          <div className="flex flex-col justify-start items-start flex-grow-0 flex-shrink-0 gap-2.5">
            <div className="flex justify-end items-center flex-grow-0 flex-shrink-0 w-9 h-5 relative overflow-hidden p-0.5 rounded-xl bg-[#ffc019]">
              {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
              <svg
                width={22}
                height={20}
                viewBox="0 0 22 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="flex-grow-0 flex-shrink-0"
                preserveAspectRatio="xMidYMid meet"
              >
                <g filter="url(#filter0_dd_305_39543)">
                  <circle cx="11.5" cy={10} r={8} fill="white" />
                </g>
                <defs>
                  <filter
                    id="filter0_dd_305_39543"
                    x="0.5"
                    y={0}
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
                      result="effect1_dropShadow_305_39543"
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
                      in2="effect1_dropShadow_305_39543"
                      result="effect2_dropShadow_305_39543"
                    />
                    <feBlend
                      mode="normal"
                      in="SourceGraphic"
                      in2="effect2_dropShadow_305_39543"
                      result="shape"
                    />
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-center items-center self-stretch flex-grow-0 flex-shrink-0 h-20 overflow-hidden gap-5 px-10 bg-white">
          <div className="flex flex-col justify-start items-start flex-grow-0 flex-shrink-0 gap-2.5">
            <div className="flex justify-end items-center flex-grow-0 flex-shrink-0 w-9 h-5 relative overflow-hidden p-0.5 rounded-xl bg-[#ffc019]">
              {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
              <svg
                width={22}
                height={20}
                viewBox="0 0 22 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="flex-grow-0 flex-shrink-0"
                preserveAspectRatio="xMidYMid meet"
              >
                <g filter="url(#filter0_dd_305_40015)">
                  <circle cx="11.5" cy={10} r={8} fill="white" />
                </g>
                <defs>
                  <filter
                    id="filter0_dd_305_40015"
                    x="0.5"
                    y={0}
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
                      result="effect1_dropShadow_305_40015"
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
                      in2="effect1_dropShadow_305_40015"
                      result="effect2_dropShadow_305_40015"
                    />
                    <feBlend
                      mode="normal"
                      in="SourceGraphic"
                      in2="effect2_dropShadow_305_40015"
                      result="shape"
                    />
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>
      {/* Group the related elements in a layout container. It arranges children vertically, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
      <div className="flex flex-col justify-start items-center flex-grow-0 flex-shrink-0 overflow-hidden bg-white">
        <div className="flex justify-center items-center self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-2.5 px-10 py-4 rounded-tr rounded-br bg-white">
          <p className="flex-grow-0 flex-shrink-0 text-lg font-medium text-left text-[#191200]">
            Actions
          </p>
        </div>
        {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
        <div className="flex justify-center items-center flex-grow-0 flex-shrink-0 h-20 relative overflow-hidden gap-6 px-10 bg-[#fffcf5]">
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
              d="M1 12C1 12 5 4 12 4C19 4 23 12 23 12C23 12 19 20 12 20C5 20 1 12 1 12Z"
              stroke="#191200"
              stroke-width={2}
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z"
              stroke="#191200"
              stroke-width={2}
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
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
              d="M11 4.00001H4C3.46957 4.00001 2.96086 4.21073 2.58579 4.5858C2.21071 4.96087 2 5.46958 2 6.00001V20C2 20.5304 2.21071 21.0392 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0392 20 20.5304 20 20V13M18.5 2.50001C18.8978 2.10219 19.4374 1.87869 20 1.87869C20.5626 1.87869 21.1022 2.10219 21.5 2.50001C21.8978 2.89784 22.1213 3.4374 22.1213 4.00001C22.1213 4.56262 21.8978 5.10219 21.5 5.50001L12 15L8 16L9 12L18.5 2.50001Z"
              stroke="#191200"
              stroke-width={2}
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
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
              d="M3 6H5M5 6H21M5 6V20C5 20.5304 5.21071 21.0391 5.58579 21.4142C5.96086 21.7893 6.46957 22 7 22H17C17.5304 22 18.0391 21.7893 18.4142 21.4142C18.7893 21.0391 19 20.5304 19 20V6H5ZM8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6M10 11V17M14 11V17"
              stroke="#191200"
              stroke-width={2}
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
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
              d="M22 11.08V12C21.9988 14.1564 21.3005 16.2547 20.0093 17.9818C18.7182 19.709 16.9033 20.9725 14.8354 21.5839C12.7674 22.1953 10.5573 22.1219 8.53447 21.3746C6.51168 20.6273 4.78465 19.2461 3.61096 17.4371C2.43727 15.628 1.87979 13.4881 2.02168 11.3363C2.16356 9.18455 2.99721 7.13631 4.39828 5.49706C5.79935 3.85781 7.69279 2.71537 9.79619 2.24013C11.8996 1.7649 14.1003 1.98232 16.07 2.85999M22 3.99999L12 14.01L9.00001 11.01"
              stroke="#191200"
              stroke-width={2}
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
        {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
        <div className="flex justify-center items-center flex-grow-0 flex-shrink-0 h-20 relative overflow-hidden gap-6 px-10 bg-white">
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
              d="M1 12C1 12 5 4 12 4C19 4 23 12 23 12C23 12 19 20 12 20C5 20 1 12 1 12Z"
              stroke="#191200"
              stroke-width={2}
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z"
              stroke="#191200"
              stroke-width={2}
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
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
              d="M11 4.00001H4C3.46957 4.00001 2.96086 4.21073 2.58579 4.5858C2.21071 4.96087 2 5.46958 2 6.00001V20C2 20.5304 2.21071 21.0392 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0392 20 20.5304 20 20V13M18.5 2.50001C18.8978 2.10219 19.4374 1.87869 20 1.87869C20.5626 1.87869 21.1022 2.10219 21.5 2.50001C21.8978 2.89784 22.1213 3.4374 22.1213 4.00001C22.1213 4.56262 21.8978 5.10219 21.5 5.50001L12 15L8 16L9 12L18.5 2.50001Z"
              stroke="#191200"
              stroke-width={2}
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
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
              d="M3 6H5M5 6H21M5 6V20C5 20.5304 5.21071 21.0391 5.58579 21.4142C5.96086 21.7893 6.46957 22 7 22H17C17.5304 22 18.0391 21.7893 18.4142 21.4142C18.7893 21.0391 19 20.5304 19 20V6H5ZM8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6M10 11V17M14 11V17"
              stroke="#191200"
              stroke-width={2}
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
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
              d="M22 11.08V12C21.9988 14.1564 21.3005 16.2547 20.0093 17.9818C18.7182 19.709 16.9033 20.9725 14.8354 21.5839C12.7674 22.1953 10.5573 22.1219 8.53447 21.3746C6.51168 20.6273 4.78465 19.2461 3.61096 17.4371C2.43727 15.628 1.87979 13.4881 2.02168 11.3363C2.16356 9.18455 2.99721 7.13631 4.39828 5.49706C5.79935 3.85781 7.69279 2.71537 9.79619 2.24013C11.8996 1.7649 14.1003 1.98232 16.07 2.85999M22 3.99999L12 14.01L9.00001 11.01"
              stroke="#191200"
              stroke-width={2}
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
        {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
        <div className="flex justify-center items-center flex-grow-0 flex-shrink-0 h-20 relative overflow-hidden gap-6 px-10 bg-[#fffcf5]">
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
              d="M1 12C1 12 5 4 12 4C19 4 23 12 23 12C23 12 19 20 12 20C5 20 1 12 1 12Z"
              stroke="#191200"
              stroke-width={2}
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z"
              stroke="#191200"
              stroke-width={2}
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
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
              d="M11 3.99998H4C3.46957 3.99998 2.96086 4.2107 2.58579 4.58577C2.21071 4.96084 2 5.46955 2 5.99998V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13M18.5 2.49998C18.8978 2.10216 19.4374 1.87866 20 1.87866C20.5626 1.87866 21.1022 2.10216 21.5 2.49998C21.8978 2.89781 22.1213 3.43737 22.1213 3.99998C22.1213 4.56259 21.8978 5.10216 21.5 5.49998L12 15L8 16L9 12L18.5 2.49998Z"
              stroke="#191200"
              stroke-width={2}
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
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
              d="M3 6H5M5 6H21M5 6V20C5 20.5304 5.21071 21.0391 5.58579 21.4142C5.96086 21.7893 6.46957 22 7 22H17C17.5304 22 18.0391 21.7893 18.4142 21.4142C18.7893 21.0391 19 20.5304 19 20V6H5ZM8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6M10 11V17M14 11V17"
              stroke="#191200"
              stroke-width={2}
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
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
              d="M22 11.08V12C21.9988 14.1564 21.3005 16.2547 20.0093 17.9818C18.7182 19.709 16.9033 20.9725 14.8354 21.5839C12.7674 22.1953 10.5573 22.1219 8.53447 21.3746C6.51168 20.6273 4.78465 19.2461 3.61096 17.4371C2.43727 15.628 1.87979 13.4881 2.02168 11.3363C2.16356 9.18455 2.99721 7.13631 4.39828 5.49706C5.79935 3.85781 7.69279 2.71537 9.79619 2.24013C11.8996 1.7649 14.1003 1.98232 16.07 2.85999M22 3.99999L12 14.01L9.00001 11.01"
              stroke="#191200"
              stroke-width={2}
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
        {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
        <div className="flex justify-center items-center flex-grow-0 flex-shrink-0 h-20 relative overflow-hidden gap-6 px-10 bg-[#fffcf5]">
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
              d="M1 12C1 12 5 4 12 4C19 4 23 12 23 12C23 12 19 20 12 20C5 20 1 12 1 12Z"
              stroke="#191200"
              stroke-width={2}
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z"
              stroke="#191200"
              stroke-width={2}
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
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
              d="M11 3.99998H4C3.46957 3.99998 2.96086 4.2107 2.58579 4.58577C2.21071 4.96084 2 5.46955 2 5.99998V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13M18.5 2.49998C18.8978 2.10216 19.4374 1.87866 20 1.87866C20.5626 1.87866 21.1022 2.10216 21.5 2.49998C21.8978 2.89781 22.1213 3.43737 22.1213 3.99998C22.1213 4.56259 21.8978 5.10216 21.5 5.49998L12 15L8 16L9 12L18.5 2.49998Z"
              stroke="#191200"
              stroke-width={2}
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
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
              d="M3 6H5M5 6H21M5 6V20C5 20.5304 5.21071 21.0391 5.58579 21.4142C5.96086 21.7893 6.46957 22 7 22H17C17.5304 22 18.0391 21.7893 18.4142 21.4142C18.7893 21.0391 19 20.5304 19 20V6H5ZM8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6M10 11V17M14 11V17"
              stroke="#191200"
              stroke-width={2}
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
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
              d="M22 11.08V12C21.9988 14.1564 21.3005 16.2547 20.0093 17.9818C18.7182 19.709 16.9033 20.9725 14.8354 21.5839C12.7674 22.1953 10.5573 22.1219 8.53447 21.3746C6.51168 20.6273 4.78465 19.2461 3.61096 17.4371C2.43727 15.628 1.87979 13.4881 2.02168 11.3363C2.16356 9.18455 2.99721 7.13631 4.39828 5.49706C5.79935 3.85781 7.69279 2.71537 9.79619 2.24013C11.8996 1.7649 14.1003 1.98232 16.07 2.85999M22 3.99999L12 14.01L9.00001 11.01"
              stroke="#191200"
              stroke-width={2}
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
        {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
        <div className="flex justify-center items-center flex-grow-0 flex-shrink-0 h-20 relative overflow-hidden gap-6 px-10 bg-white">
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
              d="M1 12C1 12 5 4 12 4C19 4 23 12 23 12C23 12 19 20 12 20C5 20 1 12 1 12Z"
              stroke="#191200"
              stroke-width={2}
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z"
              stroke="#191200"
              stroke-width={2}
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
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
              d="M11 3.99998H4C3.46957 3.99998 2.96086 4.2107 2.58579 4.58577C2.21071 4.96084 2 5.46955 2 5.99998V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13M18.5 2.49998C18.8978 2.10216 19.4374 1.87866 20 1.87866C20.5626 1.87866 21.1022 2.10216 21.5 2.49998C21.8978 2.89781 22.1213 3.43737 22.1213 3.99998C22.1213 4.56259 21.8978 5.10216 21.5 5.49998L12 15L8 16L9 12L18.5 2.49998Z"
              stroke="#191200"
              stroke-width={2}
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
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
              d="M3 6H5M5 6H21M5 6V20C5 20.5304 5.21071 21.0391 5.58579 21.4142C5.96086 21.7893 6.46957 22 7 22H17C17.5304 22 18.0391 21.7893 18.4142 21.4142C18.7893 21.0391 19 20.5304 19 20V6H5ZM8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6M10 11V17M14 11V17"
              stroke="#191200"
              stroke-width={2}
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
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
              d="M22 11.08V12C21.9988 14.1564 21.3005 16.2547 20.0093 17.9818C18.7182 19.709 16.9033 20.9725 14.8354 21.5839C12.7674 22.1953 10.5573 22.1219 8.53447 21.3746C6.51168 20.6273 4.78465 19.2461 3.61096 17.4371C2.43727 15.628 1.87979 13.4881 2.02168 11.3363C2.16356 9.18455 2.99721 7.13631 4.39828 5.49706C5.79935 3.85781 7.69279 2.71537 9.79619 2.24013C11.8996 1.7649 14.1003 1.98232 16.07 2.85999M22 3.99999L12 14.01L9.00001 11.01"
              stroke="#191200"
              stroke-width={2}
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
    {/* Group the related elements in a layout container. It arranges children with flexbox, spaces children across the available width, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
    <div className="flex justify-between items-center self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden px-5 py-[5px] bg-white">
      <p className="flex-grow-0 flex-shrink-0 text-sm text-left capitalize text-[#95928a]">
        1 to 5 of 37 results
      </p>
      {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
      <div className="flex justify-center items-center flex-grow-0 flex-shrink-0 overflow-hidden gap-2">
        {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, uses rounded corners. */}
        <div className="flex justify-center items-center flex-grow-0 flex-shrink-0 h-8 relative px-1.5 rounded-[100px]">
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
              d="M10 12L6 8L10 4"
              stroke="#8C6A0E"
              stroke-width="1.33333"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-2">
            <p className="flex-grow-0 flex-shrink-0 text-xs font-medium text-left uppercase text-[#6b510b]">
              previous
            </p>
          </div>
        </div>
        {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, uses rounded corners. */}
        <div className="flex justify-center items-center flex-grow-0 flex-shrink-0 w-8 h-8 relative px-[5.5px] rounded-[100px] bg-[#ffc019]">
          <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-2">
            <p className="flex-grow-0 flex-shrink-0 text-xs font-medium text-left uppercase text-[#191200]">
              1
            </p>
          </div>
          {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
          <svg
            width={17}
            height={16}
            viewBox="0 0 17 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="flex-grow-0 flex-shrink-0 w-4 h-4 relative"
            preserveAspectRatio="none"
          >
            <path
              d="M6.5 12L10.5 8L6.5 4"
              stroke="#191200"
              stroke-width="1.33333"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
        {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, uses rounded corners. */}
        <div className="flex justify-center items-center flex-grow-0 flex-shrink-0 w-8 h-8 relative px-1.5 rounded-[100px]">
          <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-2">
            <p className="flex-grow-0 flex-shrink-0 text-xs font-medium text-left uppercase text-[#6b510b]">
              2
            </p>
          </div>
          {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
          <svg
            width={17}
            height={16}
            viewBox="0 0 17 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="flex-grow-0 flex-shrink-0 w-4 h-4 relative"
            preserveAspectRatio="none"
          >
            <path
              d="M6.5 12L10.5 8L6.5 4"
              stroke="#8C6A0E"
              stroke-width="1.33333"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
        {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, uses rounded corners. */}
        <div className="flex justify-center items-center flex-grow-0 flex-shrink-0 w-8 h-8 relative px-1.5 rounded-[100px]">
          <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-2">
            <p className="flex-grow-0 flex-shrink-0 text-xs font-medium text-left uppercase text-[#6b510b]">
              3
            </p>
          </div>
          {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
          <svg
            width={17}
            height={16}
            viewBox="0 0 17 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="flex-grow-0 flex-shrink-0 w-4 h-4 relative"
            preserveAspectRatio="none"
          >
            <path
              d="M6.5 12L10.5 8L6.5 4"
              stroke="#8C6A0E"
              stroke-width="1.33333"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
        {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, uses rounded corners. */}
        <div className="flex justify-center items-center flex-grow-0 flex-shrink-0 w-8 h-8 relative px-1.5 rounded-[100px]">
          <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-2">
            <p className="flex-grow-0 flex-shrink-0 text-xs font-medium text-left uppercase text-[#6b510b]">
              4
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
        <div className="flex justify-center items-center flex-grow-0 flex-shrink-0 w-8 h-8 relative px-1.5 rounded-[100px]">
          <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-2">
            <p className="flex-grow-0 flex-shrink-0 text-xs font-medium text-left uppercase text-[#6b510b]">
              5
            </p>
          </div>
          {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
          <svg
            width={17}
            height={16}
            viewBox="0 0 17 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="flex-grow-0 flex-shrink-0 w-4 h-4 relative"
            preserveAspectRatio="none"
          >
            <path
              d="M6.5 12L10.5 8L6.5 4"
              stroke="#8C6A0E"
              stroke-width="1.33333"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
        {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, uses rounded corners. */}
        <div className="flex justify-center items-center flex-grow-0 flex-shrink-0 h-8 relative px-1.5 rounded-[100px]">
          <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-2">
            <p className="flex-grow-0 flex-shrink-0 text-xs font-medium text-left uppercase text-[#6b510b]">
              Next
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
</div>
  )
}

// Export Listings as the default value of this module.
export default Listings

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - STATIC LISTING DATA
// ------------------------------------------------------------
// Repeated card markup is not connected to the authenticated user-products
// endpoint.
//
// ISSUE 2 - EDIT AND DELETE ACTIONS
// ------------------------------------------------------------
// The visible actions do not call the protected product update or delete
// routes.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
