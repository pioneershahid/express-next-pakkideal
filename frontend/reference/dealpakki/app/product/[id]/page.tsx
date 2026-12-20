// Purpose. Connects a product URL to the product detail UI.
'use client'
// Import CategoriesBar from the @/components/CategoriesBar/CategoryBar package.
import CategoriesBar from '@/components/CategoriesBar/CategoryBar'
// Import BFooter from the @/components/Footer package.
import BFooter from '@/components/Footer'
// Import Navbar from the @/components/Navbar package.
import Navbar from '@/components/Navbar'
// Import ProductPage from the @/components/ProductPage package.
import ProductPage from '@/components/ProductPage'
// Import React components and hooks for rendering and state.
import React from 'react'

// Define page, accepting {params}. The function runs when called.
const page = ({params} : { params : {id: string}}) => {
  // The params type describes the dynamic id segment.
  const {id} = params
  // Write diagnostic information to the developer console.
  console.log('FOO @@@@',id)
  // The page passes that id as productId to the component that loads the record.
  return (  
    <div className="relative overflow-x-hidden">
      {/* Render the reusable ProductPage component with productId props. */}
      <ProductPage productId={id} />
      {/* Render the reusable BFooter component. */}
      <BFooter/>
    </div>
  )
}

// Export page as the default value of this module.
export default page

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - PRODUCT NOT FOUND
// ------------------------------------------------------------
// The route forwards an arbitrary id and logs it. ProductPage does not have a
// dedicated not-found or error view.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
