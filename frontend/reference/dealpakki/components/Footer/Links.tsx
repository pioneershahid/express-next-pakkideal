// Purpose. Renders navigation and legal links in the footer.
import React from 'react'
// Import Terms from ./Terms so this file can reuse that local module.
import Terms from './Terms'
// Import PrivacyPolicy from ./PrivacyPolicy so this file can reuse that local module.
import PrivacyPolicy from './PrivacyPolicy'
// Import React components and hooks for rendering and state.
import { useState } from 'react'
// Import Next.js hooks for navigation and route information.
import {useRouter} from 'next/navigation'

// Define the Links React component. It returns the interface rendered by its caller.
const Links = () => {

  // Access Next.js client-side navigation for route changes.
  const router = useRouter();
  // Define the click event handler. Its body performs the action when the event occurs.
  const handleClick = () => {
  // The handlers navigate to privacy and terms.
  router.push('/user-center/privacy');
}
  // Define the terms event handler. Its body performs the action when the event occurs.
  const handleTerms = () => {
  // Navigate to the specified route using the Next.js router.
  router.push('/user-center/t&c');
}


  // The link groups and JSX organize those actions with the other footer destinations.
  return (
    <div className="flex justify-start items-start flex-grow-0 flex-shrink-0 gap-12">
    {/* Group the related elements in a layout container. It arranges children vertically, clips overflowing content, applies responsive visibility or layout. */}
    <div className="flex flex-col justify-start items-start flex-grow-0 flex-shrink-0 overflow-hidden gap-4">
      <div className="flex justify-start items-center self-stretch flex-grow-0 flex-shrink-0 relative gap-2.5 pb-2 border-t-0 border-r-0 border-b border-l-0 border-[#e8e7e6]">
        <p className="flex-grow w-[135px] text-xs text-left capitalize text-[#191200]">blogs</p>
      </div>
      <div className="flex flex-col justify-start items-start flex-grow-0 flex-shrink-0 relative gap-2">
        {/* Render a link to 'https://dealpakki.blogspot.com/2023/08/blog-post.html'. */}
        <a className="flex-grow-0 flex-shrink-0 w-[135px] text-[10px] text-left capitalize text-[#656054]"
        href='https://dealpakki.blogspot.com/2023/08/blog-post.html' target='_blank'>
          Why do people like IOS more
        </a>
        {/* Render a link to 'https://dealpakki.blogspot.com/2023/08/iPhones-are-expensive.html'. */}
        <a className="flex-grow-0 flex-shrink-0 w-[135px] text-[10px] text-left capitalize text-[#656054]"
        href='https://dealpakki.blogspot.com/2023/08/iPhones-are-expensive.html' target='_blank'>
          Why are Iphones Expensive in Pakistan
        </a>
        {/* Render a link to 'https://dealpakki.blogspot.com/2023/08/Pakistan-Telecommunication-Authority-PTA.html'. */}
        <a className="flex-grow-0 flex-shrink-0 w-[135px] text-[10px] text-left capitalize text-[#656054]"
        href='https://dealpakki.blogspot.com/2023/08/Pakistan-Telecommunication-Authority-PTA.html' target='_blank'>
          How to PTA Approve your mobile phone
        </a>
        {/* Render a link to 'https://dealpakki.blogspot.com/2023/08/Best-selling-cars%20.html'. */}
        <a className="flex-grow-0 flex-shrink-0 w-[135px] text-[10px] text-left capitalize text-[#656054]"
        href='https://dealpakki.blogspot.com/2023/08/Best-selling-cars%20.html' target='_blank'>
        Top Selling Cars in Pakistan in 2023
        </a>
        {/* Render a link to 'https://dealpakki.blogspot.com/2023/09/E-wallet-services-in-pakistan.html'. */}
        <a className="flex-grow-0 flex-shrink-0 w-[135px] text-[10px] text-left capitalize text-[#656054]"
        href='https://dealpakki.blogspot.com/2023/09/E-wallet-services-in-pakistan.html' target='_blank'>
        E-Wallet services in Pakistan
        </a>
      </div>
    </div>
    {/* Group the related elements in a layout container. It arranges children vertically, clips overflowing content, applies responsive visibility or layout. */}
    <div className="flex flex-col justify-start items-start flex-grow-0 flex-shrink-0 w-[100px] overflow-hidden gap-4">
      <div className="flex justify-start items-center self-stretch flex-grow-0 flex-shrink-0 relative gap-2.5 pb-2 border-t-0 border-r-0 border-b border-l-0 border-[#e8e7e6] cursor-pointer">
        <p className="flex-grow w-[100px] text-xs text-left capitalize text-[#191200]">
          Help Center
        </p>
      </div>
      <div className="flex flex-col justify-start items-start flex-grow-0 flex-shrink-0 relative gap-2">
        <p className="flex-grow-0 flex-shrink-0 text-[10px] text-left capitalize text-[#656054] cursor-pointer"
        onClick={handleTerms}>
          Terms &amp; Conditions
        </p>
        <p className="flex-grow-0 flex-shrink-0 text-[10px] text-left capitalize text-[#656054] cursor-pointer"
        onClick={handleClick}>
          Privacy policy
        </p>
        <p className="flex-grow-0 flex-shrink-0 text-[10px] text-left capitalize text-[#656054] cursor-pointer">
          Cookie policy
        </p>
        <p className="flex-grow-0 flex-shrink-0 text-[10px] text-left capitalize text-[#656054] cursor-pointer">
          Data requests
        </p>
      </div>
    </div>
    {/* <div className="flex flex-col justify-start items-start flex-grow-0 flex-shrink-0 overflow-hidden gap-4">
      <div className="flex justify-start items-center self-stretch flex-grow-0 flex-shrink-0 relative gap-2.5 pb-2 border-t-0 border-r-0 border-b border-l-0 border-[#e8e7e6]">
        <p className="flex-grow w-[134px] text-xs text-left capitalize text-[#191200]">fAQs</p>
      </div>
      <div className="flex flex-col justify-start items-start flex-grow-0 flex-shrink-0 relative gap-2">
        <p className="flex-grow-0 flex-shrink-0 text-[10px] text-left capitalize text-[#656054] cursor-pointer">
          forgot password?
        </p>
        <p className="flex-grow-0 flex-shrink-0 text-[10px] text-left capitalize text-[#656054] cursor-pointer">
          report an ad or user?
        </p>
        <p className="flex-grow-0 flex-shrink-0 text-[10px] text-left capitalize text-[#656054] cursor-pointer">
          how to close your account?
        </p>
        <p className="flex-grow-0 flex-shrink-0 text-[10px] text-left capitalize text-[#656054] cursor-pointer">
          Ask us a question
        </p>
      </div>
    </div> */}
    {/* {isOpenPrivacyPolicy && <PrivacyPolicy closemodal={closePrivacyPolicy} />}
    {isTermsAndConditions && <Terms closemodal={closeTermsAndConditions} />}     */}
  </div>
  )
}

// Export Links as the default value of this module.
export default Links

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - LEGAL NAVIGATION
// ------------------------------------------------------------
// Privacy and terms navigation uses click handlers. Use semantic links for
// keyboard and browser navigation.
//
// ISSUE 2 - FIXED BLOG LINKS
// ------------------------------------------------------------
// The external links refer to fixed 2023 articles; review their availability
// and relevance.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
