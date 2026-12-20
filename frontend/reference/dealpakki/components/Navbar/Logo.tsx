// Purpose. Shows the navbar brand and links it to the home route.
import React from 'react'; 
// Import Next.js hooks for navigation and route information.
import { useRouter } from 'next/navigation';

// Define the Logo React component. It returns the interface rendered by its caller.
const Logo = () => {

  // Access Next.js client-side navigation for route changes.
  const router = useRouter();
  // The click handler uses the router for navigation.
  const handleClick = () => {
  // Navigate to the specified route using the Next.js router.
  router.push('/');
}
  // The JSX displays the brand artwork as the control.
  return (
    <img 
      src="/dplogo.svg"
      alt="Logo"
      className="h-20 relative cursor-pointer"
    onClick={handleClick}
    />
  );
};

// Export Logo as the default value of this module.
export default Logo;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - IMAGE USED AS LINK
// ------------------------------------------------------------
// An img with onClick navigates home but lacks ordinary link keyboard and
// browser behavior. Use a link to /.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
