// Purpose. Composes the main site navigation.
"use client";

// Import Logo from ./Logo so this file can reuse that local module.
import Logo from "./Logo";
// Import Location from ./Location so this file can reuse that local module.
import Location from "./Location"
// Import SearchBar from ./SearchBar so this file can reuse that local module.
import SearchBar from "./SearchBar";
// Import AdButton from ./AdButton so this file can reuse that local module.
import AdButton from "./AdButton";
// Import Buttons from ./Buttons so this file can reuse that local module.
import Buttons from "./Buttons";
// Import React components and hooks for rendering and state.
import { useState } from "react";
// Import LoginModal from ../LoginComponent/LoginModal so this file can reuse that local module.
import LoginModal from "../LoginComponent/LoginModal";
// Import SearchbarDropDown from ./SearchbarDropDown so this file can reuse that local module.
import SearchbarDropDown from "./SearchbarDropDown";
// Import LocationDropDown from ./LocationDropDown so this file can reuse that local module.
import LocationDropDown from "./LocationDropDown";
// Import Next.js hooks for navigation and route information.
import { useRouter } from "next/navigation";

// Define the Navbar React component. It returns the interface rendered by its caller.
const Navbar = () => {

  // React stores isLoginModalOpen across renders. setIsLoginModalOpen updates the state and requests a render.
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  // Define openLoginModal, this function runs when invoked by the surrounding code.
  const openLoginModal = () => {
    // Call setIsLoginModalOpen to update is login modal open state.
    setIsLoginModalOpen(true);
  };

  // Define closeLoginModal, this function runs when invoked by the surrounding code.
  const closeLoginModal = () => {
    // Call setIsLoginModalOpen to update is login modal open state.
    setIsLoginModalOpen(false);
  };

  // Access Next.js client-side navigation for route changes.
  const router = useRouter();
  // Define the chat click event handler. Its body performs the action when the event occurs.
  const handleChatClick = () => {
    // Handlers open dialogs and route to chat.
    router.push('/chat');
  }

  //searchbar for mobile

  const [isSearchBarOpen, setIsSearchBarOpen] = useState(false);

  // Define openSearchBar, this function runs when invoked by the surrounding code.
  const openSearchBar = () => {
    // Call setIsSearchBarOpen to update is search bar open state.
    setIsSearchBarOpen(true);
  };

  // Define closeSearchBar, this function runs when invoked by the surrounding code.
  const closeSearchBar = () => {
    // Call setIsSearchBarOpen to update is search bar open state.
    setIsSearchBarOpen(false);
  };

    //locationbar for mobile

    // State tracks which overlays are open.
    const [isLocationOpen, setIsLocationOpen] = useState(false);

    // Define openLocation, this function runs when invoked by the surrounding code.
    const openLocation = () => {
      // Call setIsLocationOpen to update is location open state.
      setIsLocationOpen(true);
    };
  
    // Define closeLocation, this function runs when invoked by the surrounding code.
    const closeLocation = () => {
      // Call setIsLocationOpen to update is location open state.
      setIsLocationOpen(false);
    };

  // console.log(isSearchBarOpen);

    // The JSX switches between responsive controls and mounts the selected overlays.
    return ( 
      <header className = "w-full">
      {/* Group the content in a semantic nav element. It arranges children with flexbox, spaces children across the available width, aligns items on the cross axis, applies responsive visibility or layout. */}
      <nav className=" mx-auto flex justify-between items-center
      sm:px-10 px-2 py-3">
    <div className="logo_position">
    {/* Render the reusable Logo component. */}
    <Logo/>
    </div>
    <div className="ml-4 flex space-x-2">
    <div className="searchbar">
    {/* Render the reusable Location component. */}
    <Location />
    </div>
    </div>
    <div className="ml-4 flex space-x-4"></div>
    <div className="searchbar">
    {/* Render the reusable SearchBar component. */}
    <SearchBar />
    </div>
    <div className="flex space-x-2">
    {/* Render the reusable AdButton component. */}
    <AdButton />
    </div>
    <div className="ml-8 flex space-x-4">
    <div className="searchbar">
    {/* Render the reusable Buttons component with svgPath, onClick props. */}
    <Buttons /* Chat Button */
    svgPath="/icon.svg"  onClick={handleChatClick}/>
    </div>
    <div className="searchbar">
    {/* Render the reusable Buttons component with svgPath props. */}
    <Buttons 
    svgPath="/icon1.svg" />
    </div>
    <div className="searchbar">
      <div className = "profile__icon">
      {/* //login button */}
      <Buttons svgPath="/icon2.svg" onClick={openLoginModal} />
      </div>
    </div>
    </div>
    <div className="flex space-x-2">
    <div className="phone_display">
      {/* Render the reusable Buttons component with svgPath, onClick props. */}
      <Buttons
      svgPath="/seach-icon.svg"
      onClick={openSearchBar} />
    </div>
    <div className="phone_display">
      {/* Render the reusable Buttons component with svgPath, onClick props. */}
      <Buttons
      svgPath="/map-pin.svg" 
      onClick={openLocation}
      />
    </div>
    <div className="phone_display">
      {/* Render the reusable Buttons component with svgPath props. */}
      <Buttons
      svgPath="/hamburger-icon.svg" />
    </div>
    </div>
    </nav>
    <hr />
    {/* Render this section only when the condition before && is truthy. */}
    {isLoginModalOpen && <LoginModal closemodal={closeLoginModal} />}
    {/* Render this section only when the condition before && is truthy. */}
    {isSearchBarOpen && isLocationOpen === false && <SearchbarDropDown closemodal={closeSearchBar} />}
    {/* Render this section only when the condition before && is truthy. */}
    {isLocationOpen && isSearchBarOpen === false && <LocationDropDown closemodal={closeLocation} />}
  </header>
  
  
    )
}

// Export Navbar as the default value of this module.
export default Navbar;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - OVERLAPPING OVERLAYS
// ------------------------------------------------------------
// Independent boolean states can allow login, location and search dialogs to
// overlap.
//
// ISSUE 2 - AUTH STATE NOT REFLECTED
// ------------------------------------------------------------
// The login control opens LoginModal regardless of the current authentication
// state; account and sign-out actions are absent here.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
