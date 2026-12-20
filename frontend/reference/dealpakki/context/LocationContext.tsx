// Purpose. Defines shared state for the selected location.
// src/context/LocationContext.js

import { createContext, useContext, useState, type Dispatch, type SetStateAction } from "react";

// The type and context define the shared value.
type LocationContextValue = {
  // Required current value field with type string.
  currentValue: string;
  // Required set current value field with type Dispatch<SetStateAction<string>>.
  setCurrentValue: Dispatch<SetStateAction<string>>;
};

// Set LocationContext to the result of createContext({ currentValue: "", // Provide a default value for currentValue setCurrentValue: () => {}, // Provide a def...).
const LocationContext = createContext<LocationContextValue>({
  currentValue: "", // Provide a default value for currentValue
  setCurrentValue: () => {}, // Provide a default value for setCurrentValue
});

// LocationProvider owns that state and makes it available.
export const LocationProvider = ({ children }) => {
  // React stores currentValue across renders. setCurrentValue updates the state and requests a render.
  const [currentValue, setCurrentValue] = useState("");

  // Return the JSX tree that React renders for this component.
  return (
    <LocationContext.Provider value={{ currentValue, setCurrentValue }}>
      {children}
    </LocationContext.Provider>
  );
};

// useLocation reads the nearest provider's value.
export const useLocation = () => {
  // Return the nearest provider value for LocationContext to the caller.
  return useContext(LocationContext);
};

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - SILENT MISSING PROVIDER
// ------------------------------------------------------------
// The default setter is a no-op, so consumers outside the provider fail
// silently.
//
// ISSUE 2 - NOT CONNECTED TO LOCATION UI
// ------------------------------------------------------------
// Navbar Location maintains separate state and does not consume this context
// to drive search.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
