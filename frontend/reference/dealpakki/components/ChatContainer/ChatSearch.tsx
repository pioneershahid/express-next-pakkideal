// Purpose. Collects text used to filter chat previews.

import React, { useState } from 'react';

// State holds the input value.
// The change handler updates the state and calls onSearch so the parent can filter its data.
const ChatSearch = ({ onSearch }) => {
  // React stores searchText across renders. setSearchText updates the state and requests a render.
  const [searchText, setSearchText] = useState('');

  // Define the change event handler receiving e. Its body performs the action when the event occurs.
  const handleChange = (e) => {
    // Set text to e.target.value.
    const text = e.target.value;
    // Call setSearchText to update search text state.
    setSearchText(text);
    // Call onSearch with the supplied arguments to perform this operation.
    onSearch(text);
  };

  // Return the JSX tree that React renders for this component.
  return (
    <div className="ChatSearch">
      {/* Render the input control with input type "text" and bind its value to {searchText} with a change handler. */}
      <input
        type="text"
        placeholder="Search"
        value={searchText}
        onChange={handleChange}
      />
    </div>
  );
};

// Export ChatSearch as the default value of this module.
export default ChatSearch;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - INPUT ACCESSIBILITY
// ------------------------------------------------------------
// The search field relies on a placeholder instead of an explicit accessible
// label.
//
// ISSUE 2 - FILTER SCOPE
// ------------------------------------------------------------
// The parent searches only sample buyer names, rather than actual
// conversations or product names.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
