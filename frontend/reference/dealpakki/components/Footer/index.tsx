// Purpose. Composes the storefront footer.
"use client"
// Import React components and hooks for rendering and state.
import React from 'react'
// Import Links from ./Links so this file can reuse that local module.
import Links from './Links';
// Import Subscription from ./Subscription so this file can reuse that local module.
import Subscription from './Subscription';
// Import the Link component for client-side navigation.
import Link from 'next/link';

// Define the BFooter React component. It returns the interface rendered by its caller.
const BFooter = () => {
  // The layout groups brand content, links, subscription, and the lower footer area using child components and responsive JSX.
  return (
    <div className="flex flex-col justify-center flex-start flex-grow-0 flex-shrink-0  overflow-hidden gap-10 p-10 bg-neutral-50 border-t border-r-0 border-b-0 border-l-0 border-[#e8e7e6]">
  {/* Group the related elements in a layout container. It arranges children with flexbox, spaces children across the available width. */}
  <div className="desktop_footer flex justify-between flex-start self-stretch flex-grow-0 flex-shrink-0">
    <div className="flex flex-col justify-start items-start flex-grow-0 flex-shrink-0 w-[222px] relative gap-4">
      <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative overflow-hidden gap-2.5">
        {/* Display the image from '/dplogo.svg' with alternative text. */}
        <img src='/dplogo.svg' alt='logo' className="flex-grow-0 flex-shrink-0 w-[100px] h-[100px] relative" />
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
        {/* Display the image from "/Facebook.svg". */}
        <img 
        className = "cursor-pointer"
        src="/Facebook.svg"></img>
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
  <div className='mobile_footer'>
    {/* <div className="flex flex-col justify-center items-start flex-grow-0 flex-shrink-0  overflow-hidden gap-10 p-10 bg-neutral-50 border-t border-r-0 border-b-0 border-l-0 border-[#e8e7e6]"> */}
  <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 gap-10">
    <div className="flex flex-col justify-start items-start flex-grow-0 flex-shrink-0 w-[222px] relative gap-4">
      <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative overflow-hidden gap-2.5">
      {/* Display the image from '/dplogo.svg' with alternative text. */}
      <img src='/dplogo.svg' alt='logo' className="flex-grow-0 flex-shrink-0 w-[100px] h-[100px] relative" />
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
        {/* Display the image from "/Facebook.svg". */}
        <img 
        className = "cursor-pointer"
        src="/Facebook.svg"></img>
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
    {/* <Subscription /> */}
  </div>
</div>
{/* </div> */}
</div>
  )
}

// Export BFooter as the default value of this module.
export default BFooter;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - SOCIAL ICON ACCESSIBILITY
// ------------------------------------------------------------
// Social image links need meaningful accessible names.
//
// ISSUE 2 - SUBSCRIPTION DEPENDENCY
// ------------------------------------------------------------
// The mounted Subscription component has no submission handler.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
