// Purpose. Updates the Redux user state.
// Start with an anonymous user. The UID, email, display name and photo URL are empty until authentication supplies them.
const initialState = {
    uid: null,
    email: null,
    displayName: null,
    photoUrl: null,
  };
  
  // Define userReducer, accepting state, action. The function runs when called.
  const userReducer = (state = initialState, action) => {
    // The switch returns new state for set and clear actions, and preserves the current state for unrelated actions.
    switch (action.type) {
      case 'SET_USER_ATTRIBUTES':
        // Copy the existing state and overwrite only the fields supplied in the action payload. Redux receives a new object for the update.
        return {
          ...state,
          ...action.payload,
        };
      case 'CLEAR_USER_ATTRIBUTES':
        // Restore the initial anonymous-user state when the clear action is dispatched.
        return initialState;
      default:
        // Preserve the existing state for unrelated Redux actions.
        return state;
    }
  };
  
  // Export userReducer as the default value of this module.
  export default userReducer;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - UNRESTRICTED STATE MERGE
// ------------------------------------------------------------
// SET_USER_ATTRIBUTES merges arbitrary payload fields without an explicit user
// shape.
//
// ISSUE 2 - PHOTO FIELD CASE
// ------------------------------------------------------------
// The reducer stores photoUrl while Firebase provides photoURL. Normalize this
// when creating the user payload.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
