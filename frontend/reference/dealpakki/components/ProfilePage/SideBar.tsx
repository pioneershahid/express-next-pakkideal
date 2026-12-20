// Purpose. Provides navigation between profile sections.
import React from 'react'
// Import React components and hooks for rendering and state.
import { useState } from 'react';
// Import Next.js hooks for navigation and route information.
import { useRouter } from 'next/navigation';
// Import AdIndex from ../NavBar-Overlays/AdIndex so this file can reuse that local module.
import AdIndex from '../NavBar-Overlays/AdIndex';

// Disabled modal state and open/close handlers from an earlier profile sidebar design.
// const [isModalOpen, setIsModalOpen] = useState(false);

// const openModal = () => {
//   setIsModalOpen(true);
// };

// const closeModal = () => {
//   setIsModalOpen(false);
// };


// The click handlers push profile URLs, and the color helper highlights the selected label.
const SideBar = () => {

    // Access Next.js client-side navigation for route changes.
    const router = useRouter();
    // State remembers the active navigation item.
    const [activeLink, setActiveLink] = useState('My Profile');

    // Define the security click event handler. Its body performs the action when the event occurs.
    const handleSecurityClick = () => {
      // Call setActiveLink to update active link state.
      setActiveLink('Password And Security');
      // Navigate to the specified route using the Next.js router.
      router.push('/profile/security');
    };
  
    // Define the home click event handler. Its body performs the action when the event occurs.
    const handleHomeClick = () => {
      // Navigate to the specified route using the Next.js router.
      router.push('/profile/home');
      // Call setActiveLink to update active link state.
      setActiveLink('Home');
    };
  
    // Define the bid click event handler. Its body performs the action when the event occurs.
    const handleBidClick = () => {
      // Navigate to the specified route using the Next.js router.
      router.push('/profile/bid');
      // Call setActiveLink to update active link state.
      setActiveLink('Bid Details');
    };
  
    // Define the listing click event handler. Its body performs the action when the event occurs.
    const handleListingClick = () => {
      // Navigate to the specified route using the Next.js router.
      router.push('/profile/manage-listings');
      // Call setActiveLink to update active link state.
      setActiveLink('Manage Listing');
    };
  
    // Define the profile click event handler. Its body performs the action when the event occurs.
    const handleProfileClick = () => {
      // Navigate to the specified route using the Next.js router.
      router.push('/profile');
      // Call setActiveLink to update active link state.
      setActiveLink('My Profile');
    };
  
    // Define getLinkTextColor, accepting linkText. The function runs when called.
    const getLinkTextColor = (linkText) => {
      // Return choose the text "#6b510b" when linkText === activeLink is true, otherwise the text "#191200" to the caller.
      return linkText === activeLink ? '#6b510b' : '#191200';
    };
  // Return the JSX tree that React renders for this component.
  return (
    <div className="flex flex-col justify-between items-start self-stretch flex-grow-0 flex-shrink-0 w-[280px] pr-10 pt-10 pb-6 bg-white border-t-0 border-r border-b-0 border-l-0 border-[#e8e7e6]">
    {/* Group the related elements in a layout container. It arranges children vertically, aligns items on the cross axis. */}
    <div className="flex flex-col justify-start items-center self-stretch flex-grow-0 flex-shrink-0 gap-6">
      <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative gap-2">
        <p className="self-stretch flex-grow-0 flex-shrink-0 w-[239.5px] text-base text-left uppercase text-[#95928a]">
          Account Settings
        </p>
        {/* Group the related elements in a layout container. It arranges children vertically, clips overflowing content, applies responsive visibility or layout. */}
        <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 overflow-hidden px-4 py-2.5">
          {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, uses rounded corners. */}
          <div className="toggle flex justify-start items-center flex-grow-0 flex-shrink-0 h-10 relative px-4 rounded-[100px] cursor-pointer"
          onClick={handleProfileClick}>
            <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5">
              <p className="flex-grow-0 flex-shrink-0 text-lg font-medium text-left capitalize"
              style={{ color: getLinkTextColor('My Profile') }}
              >
                My Profile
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
          <div className="toggle flex justify-start items-center flex-grow-0 flex-shrink-0 h-10 relative px-4 rounded-[100px] cursor-pointer"
          onClick={handleSecurityClick}>
            <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5">
              <p className="flex-grow-0 flex-shrink-0 text-lg text-left capitalize"
              style={{ color: getLinkTextColor('Password And Security') }}
              >
                Password And Security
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
      <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative gap-2">
        <p className="self-stretch flex-grow-0 flex-shrink-0 w-[239.5px] text-base text-left uppercase text-[#95928a]">
          seller account
        </p>
        {/* Group the related elements in a layout container. It arranges children vertically, clips overflowing content, applies responsive visibility or layout. */}
        <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 overflow-hidden px-4 py-2.5">
          {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, uses rounded corners. */}
          <div className="toggle flex justify-start items-center flex-grow-0 flex-shrink-0 h-10 relative px-4 rounded-[100px] cursor-pointer"
          onClick={handleHomeClick}>
            <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5">
              <p className="flex-grow-0 flex-shrink-0 text-lg text-left capitalize"
              style={{ color: getLinkTextColor('Home') }}>
                Home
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
          <div className="toggle flex justify-start items-center flex-grow-0 flex-shrink-0 h-10 relative px-4 rounded-[100px] cursor-pointer"
          onClick={handleBidClick}>
            <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5">
              <p className="flex-grow-0 flex-shrink-0 text-lg text-left capitalize"
              style={{ color: getLinkTextColor('Bid Details') }}>
                Bid Details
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
          <div className="toggle flex justify-start items-center flex-grow-0 flex-shrink-0 h-10 relative px-4 rounded-[100px] cursor-pointer"
          onClick={handleListingClick}>
            <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5">
              <p className="flex-grow-0 flex-shrink-0 text-lg text-left capitalize"
              style={{ color: getLinkTextColor('Password And Security') }}>
                Manage Listing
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
          <div className="toggle flex justify-start items-center flex-grow-0 flex-shrink-0 h-10 relative px-4 rounded-[100px] cursor-pointer"
          >
            <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5">
              <p className="flex-grow-0 flex-shrink-0 text-lg text-left capitalize text-[#191200]">
                Place Ad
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
    {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, uses rounded corners. */}
    <div className="flex justify-center items-center self-stretch flex-grow-0 flex-shrink-0 h-10 relative px-2 rounded-[100px] bg-[#ff1919]">
      <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-2">
        <p className="flex-grow-0 flex-shrink-0 text-base font-bold text-left capitalize text-white">
          Logout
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
          d="M6.25 12L10.25 8L6.25 4"
          stroke="white"
          stroke-width="1.33333"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </div>
    {/* {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="bg-black opacity-50 absolute inset-0 backdrop-blur-sm"></div>
          <AdIndex closeModal={closeModal} />
        </div>
      )} */}
  </div>
  )
}

// Export SideBar as the default value of this module.
export default SideBar;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - ACTIVE LINK NOT DERIVED FROM ROUTE
// ------------------------------------------------------------
// activeLink initializes to My Profile even on other profile pages. Direct
// navigation or remount can highlight the wrong section.
//
// ISSUE 2 - NAVIGATION ACCESSIBILITY
// ------------------------------------------------------------
// Click handlers should use semantic links and expose the current route.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
