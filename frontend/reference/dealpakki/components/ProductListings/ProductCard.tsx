// OVERALL PURPOSE
// This component creates an individual product card for the website.
// It receives product information from a parent component and
// displays the image, title, price, location and seller details.
// When a user clicks the card, they are taken to the product page.


// BLOCK 1 - CLIENT-SIDE EXECUTION
// ------------------------------------------------------------
// "use client";
//
// Tells Next.js that this component requires browser-side
// functionality, such as handling clicks, managing state
// and navigating between pages.

"use client";

// BLOCK 2 - IMPORTS
// ------------------------------------------------------------
// React: Library used to build the website interface.
//
// useRouter: A Next.js tool that allows users to navigate
// between pages without manually entering a website address.
//
// useState: Allows the component to temporarily store and
// update information.
//
// useEffect: Allows actions to happen when a component loads
// or when certain information changes.
// It is imported here but is not currently used.


import React from 'react'
// Import Next.js hooks for navigation and route information.
import { useRouter } from 'next/navigation';
// Import React state hooks. useEffect is imported but currently unused.
import { useEffect, useState } from 'react';

// BLOCK 3 - PRODUCT CARD COMPONENT AND PROPS
// ------------------------------------------------------------
// const ProductCard = ({ ... }) => {
//
// Creates a reusable product card component.
//
// Props are pieces of information passed from another component.
// Think of ProductCard as a blank product template and props
// as the information used to fill in that template.
//
// AdTitle       - Product title.
// AdLocation    - Location of the product.
// AdPrice       - Product price.
// UserName      - Seller's name or information.
// UserReviews   - Seller's review count.
// AdImage       - Product image address.
// numberOfStars - Number of rating stars to display.
// isFeaturedAd  - Whether the product is a featured advert.
// isExchange    - Whether the seller accepts exchange offers.
// productId     - Unique identification number of the product.
//
// These values are passed from the Products component
// explained in the previous file.
//
// This allows the same card design to display many
// different products without duplicating the design.

// ProductCard receives the information from the Products component and displays it in a card format. Each prop corresponds to a specific piece of product information, allowing for dynamic rendering of product details.
const ProductCard = ({
  AdTitle,
  AdLocation,
  AdPrice,
  UserName,
  UserReviews,
  AdImage,
  numberOfStars,
  isFeaturedAd,
  isExchange,
  productId
}) => {


  

// BLOCK 4 - ROUTER AND LOADING STATE
// ------------------------------------------------------------
// const router = useRouter();
// const [isLoading, setLoading] = useState(false);
//
// router:
// Creates a navigation tool that allows the component
// to redirect the user to another page.
//
// isLoading:
// Stores whether a loading process is happening.
// It starts as false, meaning nothing is loading.
//
// setLoading:
// A function used to change the loading status.
//
// State is essentially the component's temporary memory.
// When state changes, React updates the website interface.




  const router = useRouter();
  // Loading starts false, and the setter in the click handler is disabled.
  const [isLoading, setLoading] = useState(false);

  
// BLOCK 5 - HANDLING PRODUCT CARD CLICKS
// ------------------------------------------------------------
// const handleCardClick = () => { ... }
//
// Creates a function that runs when the user clicks
// anywhere on the product card.
//
// console.log('FOO @@@@', productId)
//
// Prints the product ID in the browser's developer console.
// This is used by developers for testing and debugging.
// It is not normally visible to website visitors.
//
// router.push(`/product/${productId}`);
//
// Redirects the user to the individual product details page.
//
// Example:
// If the product ID is 12345, the user is redirected to:
//
// /product/12345
//
// Each product has a unique ID, allowing the website
// to identify which product the user wants to view.
//
// The following lines are commented out:
//
// setLoading(true);
// if(!productId) return;
//
// This means they are currently disabled and do not run.

  const handleCardClick = () => {
    // Write diagnostic information to the developer console.
    console.log('FOO @@@@',productId)
    // setLoading(true);
    // if(!productId) return
    // Navigate to the product detail route using the supplied ID. The missing-ID guard is currently disabled.
    router.push(`/product/${productId}`);
  };

  


// BLOCK 6 - MAIN PRODUCT CARD DESIGN
// ------------------------------------------------------------
// return (
// The click target is a div. Keyboard navigation is not implemented here.
//   <div className="..." onClick={handleCardClick}>
//
// Creates the main container that holds the entire product card.
//
// The className contains Tailwind CSS styling instructions.
//
// These instructions control:
// - Card width (250 pixels).
// - Rounded corners.
// - Alignment of content.
// - Content overflow.
// - Mouse cursor appearance.
//
// The style property adds a shadow and a small left margin.
//
// onClick={handleCardClick}
//
// Connects the card to the click function.
// When the user clicks the card, the navigation function runs.


  return (
    <div
    className="flex flex-col justify-start items-center flex-grow-0 flex-shrink-0 w-[250px] relative overflow-hidden rounded-[20px] cursor-pointer"
    style={{ boxShadow: "0px 6px 14px 1px rgba(173,173,173,0.25)",
              marginLeft: "1px",}}
    onClick={handleCardClick}
  >
      {/* Show the loading overlay only when isLoading becomes true. */}
      {isLoading && (
        <div className="fixed top-0 left-0 z-50 w-screen h-screen flex items-center justify-center">
          {/* Group the related elements in a layout container. It arranges children vertically, aligns items on the cross axis, uses rounded corners. */}
          <div className="bg-white border py-2 px-5 rounded-lg flex items-center flex-col">
            <div className="loader-dots block relative w-20 h-5 mt-2">
              <div className="absolute top-0 mt-1 w-3 h-3 rounded-full bg-green-500"></div>
              <div className="absolute top-0 mt-1 w-3 h-3 rounded-full bg-green-500"></div>
              <div className="absolute top-0 mt-1 w-3 h-3 rounded-full bg-green-500"></div>
              <div className="absolute top-0 mt-1 w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <div className="text-gray-500 text-xs font-medium mt-2 text-center">
              Loading...
            </div>
          </div>
        </div>
      )}
    <div className="flex-grow-0 flex-shrink-0 w-[350px] h-[180px]">
      {/* Display the product image from the parent listing. The image has no alt text. */}
      <img
        src={AdImage}
        className="w-[250px] h-[180px] absolute left-[-0.5px] top-[-0.5px] object-cover"
      />
      {/* Show the featured badge when the listing is marked featured. */}
      {isFeaturedAd && (
      <div className="flex justify-center items-center h-[33.6px] absolute left-0 top-[15.2px] overflow-hidden gap-2.5 p-2.5 rounded-tr-[100px] rounded-br-[100px] bg-[#ffd400]">
        <p className="flex-grow-0 flex-shrink-0 text-xs text-left capitalize text-black">
          Featured Ad?
        </p>
      </div>
      )}
      {/* The previous and next image controls are disabled. */}
      {/* <div className="mspace flex justify-between items-center w-[230px] absolute left-2.5 top-24 cursor-pointer">
        <img
          src={"back.svg"} // Use the imported SVG component here
        />
          <img
          src={"front.svg"} // Use the imported SVG component here
        />
      </div> */}
    </div>
    {/* Group the related elements in a layout container. It arranges children vertically, clips overflowing content, applies responsive visibility or layout. */}
    <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-4 p-4 border-t-0 border-r-0 border-b border-l-0 border-[#e8e7e6]">
      <p className="self-stretch flex-grow-0 flex-shrink-0 w-[218px] text-base text-left capitalize text-[#6b510b]">
        {/* Display the title received from the parent. */}
        {AdTitle}
      </p>
      {/* Show the exchange offer only when the listing permits exchanges. */}
      {isExchange && (
      <div className="flex justify-start items-center self-stretch flex-grow-0 flex-shrink-0 relative gap-2.5">
      {/* Display the image from {"handshake.svg"}. */}
      <img
          src={"handshake.svg"} // Use the imported SVG component here
        />
        <p className="flex-grow-0 flex-shrink-0 text-xs text-left capitalize text-[#656054]">
          Accepting Exchange Offer
        </p>
      </div>
      )}
      {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis. */}
      <div className="flex justify-start items-center self-stretch flex-grow-0 flex-shrink-0 relative gap-2.5">
      {/* Display the image from {"/map-pin.svg"}. */}
      <img
          src={"/map-pin.svg"} // Use the imported SVG component here
        />
        <p className="flex-grow-0 flex-shrink-0 text-xs text-left capitalize text-[#95928a]">
          {/* Display the location supplied by the listing. */}
          {AdLocation}
        </p>
      </div>
      <div className="flex justify-start items-end flex-grow-0 flex-shrink-0 relative gap-1.5">
        <p className="flex-grow-0 flex-shrink-0 text-xl font-medium text-left capitalize text-[#b51212]">
          {/* Display the raw price without currency formatting. */}
          {AdPrice}
        </p>
      </div>
    </div>
    <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 overflow-hidden gap-4 p-4">
      {/* Group the related elements in a layout container. It arranges children with flexbox, spaces children across the available width, aligns items on the cross axis. */}
      <div className="flex justify-between items-center self-stretch flex-grow-0 flex-shrink-0 h-[17px]">
        {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis. */}
        <div className="flex justify-start items-center flex-grow relative gap-2.5">
          {/* Group the related elements in a layout container. It arranges children with flexbox, clips overflowing content, uses rounded corners, applies responsive visibility or layout. */}
          <div className="flex-grow-0 flex-shrink-0 w-[17px] h-[17px] relative overflow-hidden rounded-[100px]">
          {/* The seller avatar uses a fixed image for every seller. */}
          <img
          src="/userProfilePic.png"
          />
            </div>
          <div className="flex justify-start items-start flex-grow-0 flex-shrink-0 relative">
            <p className="flex-grow-0 flex-shrink-0 text-sm text-left capitalize text-[#95928a]">
              {/* Display the seller name; the checkmark beside it is unconditional. */}
              {UserName}
            </p>
            {/* Display the image from {"/checkmark.svg"}. */}
            <img
              src={"/checkmark.svg"} // Use the imported SVG component here
            />
          </div>
        </div>
        {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
        <div className="flex justify-start items-center self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-0.5">
        {/* Generate stars based on the numberOfStars prop */}
        {/* Generate one star per rating value; the parent currently supplies five stars. */}
        {Array.from({ length: numberOfStars }).map((_, index) => (
          <img key={index} src={"/star.svg"} />
        ))}
        <p className="flex-grow-0 flex-shrink-0 text-[10px] text-left capitalize text-[#95928a]">
          {/* Display the review count supplied by the parent, currently a fixed value. */}
          {UserReviews}
        </p>
      </div>
      </div>
    </div>
  </div>
  )
}

// Export the reusable card for the Products component.
export default ProductCard

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - LOADING STATE NEVER ACTIVATED
// ------------------------------------------------------------
// The loading setter is commented out in the navigation handler.
//
// ISSUE 2 - MISSING PRODUCT ID GUARD
// ------------------------------------------------------------
// The commented guard permits navigation to /product/undefined.
//
// ISSUE 3 - SELLER AND PRICE DISPLAY
// ------------------------------------------------------------
// Raw price has no currency formatting; avatar and verification checkmark are
// unconditional. Parent supplies fixed reviews and ratings.
//
// ISSUE 4 - ACCESSIBILITY
// ------------------------------------------------------------
// The clickable card div is not keyboard-operable and the image lacks alt
// text. Relative asset paths can resolve inconsistently.
//
// ISSUE 5 - DEBUG CODE
// ------------------------------------------------------------
// useEffect is imported but unused and the click handler logs the product ID.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
