// Purpose. Defines Redux action creators for user state.
// actions.js
// The set action carries user attributes as a payload.
export const setUserAttributes = (userAttributes) => ({
    type: 'SET_USER_ATTRIBUTES',
    payload: userAttributes,
  });
  
  // The clear action carries a reset type for the reducer.
  export const clearUserAttributes = () => ({
    type: 'CLEAR_USER_ATTRIBUTES',
  });

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - UNTYPED PAYLOAD
// ------------------------------------------------------------
// setUserAttributes accepts untyped fields. A typed user contract would
// prevent unexpected or missing attributes.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
