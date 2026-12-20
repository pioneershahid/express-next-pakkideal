// Purpose. Creates the frontend Redux store.
// store.js
import { createStore, combineReducers } from 'redux';
// Import userReducer from ./userReducer so this file can reuse that local module.
import userReducer from './userReducer';

// combineReducers installs the user reducer.
export const rootReducer = combineReducers({
  user: userReducer,
  // Add more reducers if needed
});

// RootState derives the state type from that reducer, and createStore constructs the store instance.
export type RootState = ReturnType<typeof rootReducer>;

// Set store to the result of createStore(rootReducer).
const store = createStore(rootReducer);

// Export store as the default value of this module.
export default store;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - IN-MEMORY STORE
// ------------------------------------------------------------
// The singleton Redux store resets on page reload. Sync state from Firebase on
// startup rather than retaining stale identity independently.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
