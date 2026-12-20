// Purpose. Fetches and renders a single listing.
"use client";

// Import React components and hooks for rendering and state.
import React from "react";
// Import ProductView from ./productView so this file can reuse that local module.
import ProductView from "./productView";
// Import React components and hooks for rendering and state.
import { useEffect, useState } from "react";

// Read the public environment configuration used by the browser.
const backendEndpoint = process.env.NEXT_PUBLIC_BACKEND_ENDPOINT;

// Define Product as a reusable TypeScript type for checking compatible values.
type Product = {
  // Required title field with type string.
  title: string;
  // Required description field with type string.
  description: string;
  // Required s3 url field with type string[].
  s3_url: string[];
  // Required place field with type string.
  place: string;
  // Required price field with type string | number.
  price: string | number;
  // Required main category field with type string.
  mainCategory: string;
  // Required posted by user field with type string.
  postedByUser: string;
};

// Define the ProductPage React component with incoming props { productId }. It returns the interface rendered by its caller.
const ProductPage = ({ productId }) => {
  // React stores product across renders. setProducts updates the state and requests a render.
  const [product, setProducts] = useState<Product | null>(null);
  // React stores loading across renders. setLoading updates the state and requests a render.
  const [loading, setLoading] = useState(true);

  // The effect fetches the record for productId, state tracks the request, and the render passes its fields to ProductView when available.
  useEffect(() => {
    // Fetch data when the component mounts
    fetch(`${backendEndpoint}/api/v1/products/id/${productId}`)
      .then((response) => response.json())
      .then((data) => {
        // Call setProducts to update products state.
        setProducts(data); // Update the products state with the fetched data
        // Call setLoading to update loading state.
        setLoading(false); // Set loading to false when data is fetched
      })
      .catch((error) => {
        // Write diagnostic information to the developer console.
        console.error("Error fetching data:", error);
        // Call setLoading to update loading state.
        setLoading(false); // Set loading to false on error
      });
  }, [productId]);

  // The Product type describes the response used by this view.
  return (
    <>
      {/* Choose which JSX section to render based on the condition. */}
      {product ? (
        <ProductView
          AdTitle={product.title}
          AdDescription={product.description}
          AdImage={product.s3_url}
          AdLocation={product.place}
          AdPrice={product.price}
          AdViews={"1200"}
          Brand={product.mainCategory}
          Condition={"New"}
          UserName={product.postedByUser}
          UserReviews={"20"}
          TopBid={"50,000"}
          userProfilePicture={"userProfilePic.png"}
        />
      ) : null}
    </>
  );
};

// Export ProductPage as the default value of this module.
export default ProductPage;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - HTTP ERRORS TREATED AS PRODUCTS
// ------------------------------------------------------------
// The fetch parses JSON without checking response.ok. A 404 or 500 error
// object can be stored as Product.
//
// ISSUE 2 - NO LOADING OR NOT FOUND UI
// ------------------------------------------------------------
// loading is updated but unused in the render. The page can appear blank
// during loading or on failure.
//
// ISSUE 3 - REQUEST RACE
// ------------------------------------------------------------
// No cancellation or request identity check prevents a slower earlier product
// response from replacing a newer one.
//
// ISSUE 4 - FIXED PRODUCT METRICS
// ------------------------------------------------------------
// Views, condition, reviews, top bid and profile picture are hardcoded;
// mainCategory is used as Brand.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
