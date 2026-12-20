// Purpose. Loads and renders the latest product cards.
// This code is responsible for displaying the Latest Products section on the storefront homepage. 
// It retrieves product information from the backend and displays each product as an individual product card.

// Backend - Stores product information
// API request (fetch) - Requests product information
// Products state - Temporarily holds retrieved information

// Latest Products
// Product 1 - Price · Location ★★★★★
// Product 2 - Price · Location ★★★★★
// Product 3 - Price · Location ★★★★★

// Block 1 – Client-side execution
// Tells Next.js that this component needs to run on the user's browser, allowing it to manage changing information and perform actions after the component loads.
"use client";

// Imports existing tools and components instead of building everything from scratch.
// - React – Library used to build the website interface.
// - useEffect – Allows actions to happen when the component loads.
// - useState – Allows information to be stored and updated within the component.
// - ProductCard – A reusable design for displaying an individual product.

import React from "react";
// Import React components and hooks for rendering and state.
import { useEffect, useState } from "react";
// Import ProductCard from ./ProductCard so this file can reuse that local module.
import ProductCard from "./ProductCard"; //This tells the Products component to use the ProductCard component from another file.

// Block 3 – Backend connection
// Retrieves the backend server address from the application's configuration.
// For example, the backend address could be https://api.example.com.
// This allows the developer to change the server address without rewriting this component.
const backendEndpoint = process.env.NEXT_PUBLIC_BACKEND_ENDPOINT;

// Block 4 – Creating temporary storage (State)
// Creates the Products component and two temporary storage mechanisms.
// Variable	Purpose	Starting value
// products	- Holds retrieved products -	Empty list
// setProducts -	Updates the product list - Function
// loading -	Indicates whether data is being retrieved	- True
// setLoading	- Updates the loading status	- Function
// Think of state as the component's temporary memory. When the information changes, React automatically updates the relevant website content.

// State stores the results and loading status.
const Products = () => {
  // React stores products across renders. setProducts updates the state and requests a render.
  const [products, setProducts] = useState([]);
  // React stores loading across renders. setLoading updates the state and requests a render.
  const [loading, setLoading] = useState(true);

//  Block 5 – Requesting products from the backend
// When the component loads, it automatically sends a request to the backend using an API.
// An API is a communication mechanism that allows the frontend and backend to exchange information.
// Frontend (Website) - // Request products/ Return product data - Backend (Server)
// The backend treats /5 as page five of ten products, starting at index 40.

  // The effect fetches one page and normalizes unexpected payloads to an empty array.
  useEffect(() => {
    // Fetch data when the component mounts
    // IMPORTANT ISSUE DISCOVERED IN THE PREVIOUS FRONTEND CODE
    // This requests the fifth page of ten products, starting at index 40.
    // A database with fewer than 41 matching records returns an empty list.
    // The heading says Latest Products but date ordering is not requested by this API.
    // The original request is retained for review.
    fetch(`${backendEndpoint}/api/v1/products/all/5`)
      .then((response) => response.json())
      .then((data) => {
        // Converts the backend response into information that JavaScript can understand and checks whether it is a valid list.
        // If it is a list, the products are saved in temporary memory. Otherwise, an empty list is saved.
        // The loading status is then changed to false, indicating that the request has finished.
        if (Array.isArray(data)) {
          // Call setProducts to update products state.
          setProducts(data); // Update the products state with the fetched data
        } else {
          // Call setProducts to update products state.
          setProducts([]);
        }
        // Call setLoading to update loading state.
        setLoading(false); // Set loading to false when data is fetched
      })
      .catch((error) => {
        // Write diagnostic information to the developer console.
        console.error("Error fetching data:", error);
        // Call setProducts to update products state.
        setProducts([]);
        // Call setLoading to update loading state.
        setLoading(false); // Set loading to false on error
      });
  }, []);

  // Creates the visible section of the website and adds the heading Latest Products.
  // The className values are CSS styling instructions that control appearance, including spacing, background colour, alignment and borders.

  // The map transforms each record into a keyed card group.
  return (
    <div className="products_layout flex flex-col justify-start items-start self-stretch flex-grow-0 ml-12 mt-16 flex-shrink-0 relative overflow-hidden gap-10 bg-white">
      <p className="flex-grow-0 flex-shrink-0 text-2xl text-left capitalize text-[#191200]">
        Latest Products
      </p>
      {/* Group the related elements in a layout container. It arranges children with flexbox, uses rounded corners. */}
      <div className="products_phone flex flex-wrap space-x-5  rounded-[20px] bg-white border-y border-[#e8e7e6]">
        {/* The map function goes through the retrieved product list and creates a separate product card for every product. */}
        {/* Instead of manually designing hundreds of product cards, the developer creates one reusable design and automatically fills it with different information. */}
        {/* The key uses each product's unique ID to help React identify individual products. */}
        {products?.map((product, index) => (
          <React.Fragment key={product._id}>
            {/* Pass each database record into the ProductCard. The review count and rating are fixed placeholders. The first stored image is used as the card preview. */}
            <ProductCard //Passes information received from the backend into the reusable ProductCard component. This is the main linkage between the two components.
              AdTitle={product.title}
              AdLocation={product.place}
              AdPrice={product.price}
              UserName={product.postedByUser}
              UserReviews={"(5)"}
              AdImage={product.s3_url[0]}
              numberOfStars={5}
              isFeaturedAd={product.featured}
              isExchange={product.exchange}
              productId={product._id}
            />
            {/* Creates two empty elements after each product card. These may have been intended for layout or spacing purposes but appear unnecessary without further styling. */}
            <div></div>
            <div></div> {/* Empty div after each ProductCard */}

          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

// Export Products as the default value of this module.
export default Products;
// Makes the Products component available for use in other files.

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - IMPORTANT PAGINATION ISSUE
// ------------------------------------------------------------
// /all/5 requests page five beginning at index 40, rather than a five-item
// limit. A small database yields an empty section.
//
// ISSUE 2 - LATEST SORT NOT REQUESTED
// ------------------------------------------------------------
// The backend scan is not ordered by dateAdded. The heading may not match the
// data order.
//
// ISSUE 3 - LOADING AND ERROR FEEDBACK
// ------------------------------------------------------------
// loading is updated but never rendered; failures are only logged or converted
// to empty arrays.
//
// ISSUE 4 - HARDCODED METRICS
// ------------------------------------------------------------
// Reviews and stars are fixed. An empty s3_url array gives an undefined image.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
