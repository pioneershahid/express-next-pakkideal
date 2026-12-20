// Purpose. Loads products for a selected category.
"use client"

// Import React components and hooks for rendering and state.
import React, { useState, useEffect } from "react";
// Import CategoryBluePrint from ./Categories so this file can reuse that local module.
import CategoryBluePrint from "./Categories";
// Import ProductCard from the @/components/ProductListings/ProductCard package.
import ProductCard from "@/components/ProductListings/ProductCard";

// Read the public environment configuration used by the browser.
const backendEndpoint = process.env.NEXT_PUBLIC_BACKEND_ENDPOINT;
// Define the CategoryIndex React component with incoming props {selectedCategory}. It returns the interface rendered by its caller.
const CategoryIndex = ({selectedCategory}) => {
  // React stores products across renders. setProducts updates the state and requests a render.
  const [products, setProducts] = useState([]);
  // State holds the results and loading flag.
  const [loading, setLoading] = useState(true);

  // The effect fetches filtered products when the category changes.
  useEffect(() => {
    // Only run this branch when selectedCategory evaluates to true.
    if (selectedCategory) {
      // Fetch data when the component mounts or when selectedCategory changes
      fetch(`${backendEndpoint}/api/v1/products/category/5/${selectedCategory}`)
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
    }
  }, [selectedCategory]);



  // Write diagnostic information to the developer console.
  console.log(products);

  // The view converts the returned records into product cards.
  return (
    <div>
      {/* Render a repeated interface element for each item in the collection. */}
      {selectedCategory ? (
      <div className="products_layout flex flex-col justify-start items-start self-stretch flex-grow-0 ml-12 mt-16 flex-shrink-0 relative overflow-hidden gap-10 bg-white">
      <p className="flex-grow-0 flex-shrink-0 text-2xl text-left capitalize text-[#191200]">
        Latest Products in {selectedCategory}
      </p>
      <div className="products_phone flex flex-wrap space-x-5  rounded-[20px] bg-white border-y border-[#e8e7e6]">
        {/* Render a repeated interface element for each item in the collection. */}
        {products?.map((product, index) => (
          <React.Fragment key={product._id}>
            {/* Render the reusable ProductCard component with AdTitle, AdLocation, AdPrice, UserName, UserReviews, AdImage, numberOfStars, isFeaturedAd props. */}
            <ProductCard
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
            <div></div>
            <div></div> {/* Empty div after each ProductCard */}
          </React.Fragment>
        ))}
      </div>
    </div>
      ):(
        <p>Loading...</p>
      )}
      </div>
  );
  
};

// Export CategoryIndex as the default value of this module.
export default CategoryIndex;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - WRONG PAGINATION
// ------------------------------------------------------------
// /category/5/ requests the fifth page of ten results. Categories with fewer
// than 41 matching products appear empty.
//
// ISSUE 2 - RESPONSE VALIDATION
// ------------------------------------------------------------
// setProducts(data) accepts error objects and rendering products.map can fail.
//
// ISSUE 3 - REQUEST STATE
// ------------------------------------------------------------
// Loading is not reset when a category changes, errors are only logged, and
// earlier responses can overwrite newer selections.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
