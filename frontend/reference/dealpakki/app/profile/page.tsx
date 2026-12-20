// Purpose. Provides the main profile route.
'use client'
// Import BFooter from the @/components/Footer package.
import BFooter from '@/components/Footer'
// Import ProfilePage from the @/components/ProfilePage/Index package.
import ProfilePage from '@/components/ProfilePage/Index'
// Import ProfilePageContent from the @/components/ProfilePage/Main package.
import ProfilePageContent from '@/components/ProfilePage/Main'
// Import React components and hooks for rendering and state.
import React from 'react'
// Import Redux hooks and providers for shared frontend state.
import { useSelector } from 'react-redux';

// The typed params appear in the signature, but the rendered view does not use them.
const page = ({params} : { params : {id: string}}) => {
  // const userAttributes = useSelector((state) => state.user);
  // console.log("FOO", userAttributes.uid);
  // userAttributes.uid =  params;
  // The page mounts ProfilePage and the footer.
  return (
    <div className="relative overflow-x-hidden">
        {/* Render the reusable ProfilePage component. */}
        <ProfilePage/>
      {/* Render the reusable BFooter component. */}
      <BFooter/>
    </div>
  )
}

// Export page as the default value of this module.
export default page;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - UNGUARDED PROFILE
// ------------------------------------------------------------
// The route mounts ProfilePage without checking authentication.
//
// ISSUE 2 - SAVE API MISMATCH
// ------------------------------------------------------------
// The child editor posts to an unmounted signup endpoint.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
