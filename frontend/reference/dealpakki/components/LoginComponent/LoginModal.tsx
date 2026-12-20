// Purpose. Displays sign-in UI and connects it to Firebase.

import React, { useEffect } from 'react'
// Import React components and hooks for rendering and state.
import { useState } from 'react'
// Import LoginButton from ./LoginButton so this file can reuse that local module.
import LoginButton from './LoginButton'
// Import { FsvgIcon, GsvgIcon, PsvgIcon } from ./Icons so this file can reuse that local module.
import { FsvgIcon, GsvgIcon, PsvgIcon } from './Icons'
// Import { app, initFirebase } from the @/firebase/firebaseApp package.
import { app, initFirebase } from '@/firebase/firebaseApp'
// Import Firebase Authentication functions for signing in and tracking identity.
import { getAuth, signInWithPopup, GoogleAuthProvider, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
// Import Firebase Authentication functions for signing in and tracking identity.
import { onAuthStateChanged } from 'firebase/auth'
// Import Firebase Authentication functions for signing in and tracking identity.
import { getRedirectResult, FacebookAuthProvider } from "firebase/auth";
// Import { useAuthState } from the react-firebase-hooks/auth package.
import { useAuthState } from 'react-firebase-hooks/auth'; 
// Import Next.js hooks for navigation and route information.
import { useRouter } from 'next/navigation'
// Import Redux hooks and providers for shared frontend state.
import { useDispatch } from 'react-redux'
// Import { setUserAttributes } from the @/context/auth/userActions package.
import { setUserAttributes } from '@/context/auth/userActions'
// Import { clearUserAttributes } from the @/context/auth/userActions package.
import { clearUserAttributes } from '@/context/auth/userActions'

// The sign-in functions implement Google popup and email sign-in.
const LoginModal = ({closemodal}) => {
  //initialize firebase
  initFirebase();
  app;
  //setting up google auth provider
  const provider = new GoogleAuthProvider();
  // Set auth to the result of getAuth().
  const auth = getAuth();
  // Set [loading] to the result of useAuthState(auth).
  const [loading] = useAuthState(auth);
  // State and input handlers manage the credentials and current user.
  const [user, setUser] = useState(null);
  
  // React stores email across renders. setEmail updates the state and requests a render.
  const [email, setEmail] = useState('');
  // React stores password across renders. setPassword updates the state and requests a render.
  const [password, setPassword] = useState('');
  
  // ...

  const handleEmailChange = (e: { target: { value: React.SetStateAction<string> } }) => {
    // Call setEmail to update email state.
    setEmail(e.target.value);
  };

  // Define the password change event handler receiving e. Its body performs the action when the event occurs.
  const handlePasswordChange = (e: { target: { value: React.SetStateAction<string> } }) => {
    // Call setPassword to update password state.
    setPassword(e.target.value);
  };
  
  // Get the Redux dispatch function for sending state updates.
  const dispatch = useDispatch();

  // Access Next.js client-side navigation for route changes.
  const router = useRouter();
  // Write diagnostic information to the developer console.
  console.log(user)

  // Define signIn, this function runs when invoked by the surrounding code.
  const signIn = async () => {
    // Wait for the result of signInWithPopup(auth, ...) and store the result in result.
    const result = await signInWithPopup(auth, provider);
    // Write diagnostic information to the developer console.
    console.log(result.user.uid,"signed in Google");
  }

  // Define the TsignIn React component. It returns the interface rendered by its caller.
  const TsignIn = async () => {
    // Call signInWithEmailAndPassword(auth, email, password)     .then((userCredential) => {       // Signed in        const user = userCredential.user;       console.log(user,"signed in with Email");       // ...     })     .catch with the supplied arguments to perform this operation.
    signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      // Signed in 
      const user = userCredential.user;
      // Write diagnostic information to the developer console.
      console.log(user,"signed in with Email");
      // ...
    })
    .catch((error) => {
      // Set errorCode to error.code.
      const errorCode = error.code;
      // Set errorMessage to error.message.
      const errorMessage = error.message;
    });
  }
  // The effect subscribes to auth changes and unsubscribes during cleanup.
  useEffect(() => {
    // Set unsubscribe to the result of onAuthStateChanged(auth, ...).
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      // Call setUser to update user state.
      setUser(user); // Update the user state
    });
    // JSX renders the overlay and sign-in controls.
    return () => unsubscribe();
  }, [auth]);


  // Only run this branch when user evaluates to true, the else branch handles the other case.
  if (user) {
    // Extract uid, email, displayName, photoUrl from user for use as local variables.
    const { uid, email, displayName, photoUrl } = user;
    // Set userAttributes to an object with 4 fields.
    const userAttributes = { uid, email, displayName, photoUrl };
    // Call dispatch with the supplied arguments to perform this operation.
    dispatch(setUserAttributes(userAttributes));
    // Navigate to the specified route using the Next.js router.
    router.push('/profile')
  } 
  else {
    // Call dispatch with the supplied arguments to perform this operation.
    dispatch(clearUserAttributes());
    // Write diagnostic information to the developer console.
    console.log("user not logged in")
    // User is not authenticated, render the login modal
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden">
    <div className="bg-black opacity-50 absolute inset-0 backdrop-blur-sm"></div>
    <div className="w-[40%] max-w-[1512px] h-[90%] relative">
      {/* Group the related elements in a layout container. It arranges children vertically, uses rounded corners. */}
      <div className="flex flex-col h-full overflow-y-auto rounded-xl bg-white">
        {/* Group the related elements in a layout container. It arranges children with flexbox, spaces children across the available width, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
        <div className="flex justify-between items-center self-stretch flex-grow-0 flex-shrink-0 h-20 relative overflow-hidden px-10 py-4 bg-white border-t-0 border-r-0 border-b border-l-0 border-[#e8e7e6]">
        <p className="flex-grow-0 flex-shrink-0 text-2xl text-left capitalize text-[#191200]">
          Login
        </p>
        <div
          onClick={closemodal}
          className="flex justify-start items-center flex-grow-0 flex-shrink-0 h-10 px-2 rounded-[100px] bg-white cursor-pointer"
        >
          <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-0.5">
            {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
            <svg
              width={20}
              height={20}
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="flex-grow-0 flex-shrink-0 w-5 h-5 relative"
              preserveAspectRatio="none"
            >
              <path
                d="M15 5L5 15M5 5L15 15"
                stroke="#6B510B"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
      <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 overflow-hidden gap-2.5 p-10 bg-white">
        {/* Group the related elements in a layout container. It arranges children vertically, clips overflowing content, applies responsive visibility or layout. */}
        <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-10">
          <p className="self-stretch flex-grow-0 flex-shrink-0 w-[432px] text-base text-center capitalize text-[#95928a]">
            To place the bid you have to first login in your account
          </p>
          {/* Group the related elements in a layout container. It arranges children vertically, aligns items on the cross axis. */}
          <div className="flex flex-col justify-center items-center self-stretch flex-grow-0 flex-shrink-0 gap-6">
          {/* Render the reusable LoginButton component with signIn, Text, svgIcon props. */}
          <LoginButton 
                    signIn={signIn}
                  Text={"login with google"} svgIcon={GsvgIcon}/>
          {/* Render the reusable LoginButton component with signIn, Text, svgIcon props. */}
          <LoginButton
                    signIn={signIn}
                    Text={"login with facebook"} svgIcon={FsvgIcon}/>
          {/* Render the reusable LoginButton component with signIn, Text, svgIcon props. */}
          <LoginButton
                    signIn={TsignIn}
                    Text={"login with phone"} svgIcon={PsvgIcon}/>
          </div>
          {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
          <div className="flex justify-center items-center self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-2">
            {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
            <svg
              width={196}
              height={2}
              viewBox="0 0 196 2"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="flex-grow"
              preserveAspectRatio="none"
            >
              <line y1={1} x2={196} y2={1} stroke="#E8E7E6" />
            </svg>
            <p className="flex-grow-0 flex-shrink-0 text-base text-center capitalize text-[#95928a]">
              OR
            </p>
            {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
            <svg
              width={196}
              height={2}
              viewBox="0 0 196 2"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="flex-grow"
              preserveAspectRatio="none"
            >
              <line y1={1} x2={196} y2={1} stroke="#E8E7E6" />
            </svg>
          </div>
          {/* Group the related elements in a layout container. It arranges children vertically, aligns items on the cross axis. */}
          <div className="flex flex-col justify-center items-center self-stretch flex-grow-0 flex-shrink-0 gap-8">
            <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 gap-2.5 rounded-[10px]">
              <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative gap-2.5">
                <p className="flex-grow-0 flex-shrink-0 text-sm text-left capitalize text-[#171000]">
                  Email
                </p>
                <div className="input-container">
              {/* Render the input control with input type "text" and bind its value to {email} with a change handler. */}
              <input className="input-field pl-6" value={email} onChange={handleEmailChange} type="text" id='email' placeholder="Enter Your Email Here"/>
              </div>
              </div>
            </div>
            <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 gap-2.5 rounded-[10px]">
              <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative gap-2.5">
                <p className="flex-grow-0 flex-shrink-0 text-sm text-left capitalize text-[#171000]">
                  Password
                </p>
                <div className="input-container">
              {/* Render the input control with input type "text" and bind its value to {password} with a change handler. */}
              <input className="input-field pl-6" value={password} onChange={handlePasswordChange} type="text" id="password" placeholder="Enter Your Password Here"/>
                  {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
                  <svg
                    width={14}
                    height={14}
                    viewBox="0 0 14 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="flex-grow-0 flex-shrink-0 w-3.5 h-3.5 relative"
                    preserveAspectRatio="xMidYMid meet"
                  >
                    <path
                      d="M0.583252 6.99992C0.583252 6.99992 2.91659 2.33325 6.99992 2.33325C11.0833 2.33325 13.4166 6.99992 13.4166 6.99992C13.4166 6.99992 11.0833 11.6666 6.99992 11.6666C2.91659 11.6666 0.583252 6.99992 0.583252 6.99992Z"
                      stroke="#191200"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M6.99992 8.74992C7.96642 8.74992 8.74992 7.96642 8.74992 6.99992C8.74992 6.03342 7.96642 5.24992 6.99992 5.24992C6.03342 5.24992 5.24992 6.03342 5.24992 6.99992C5.24992 7.96642 6.03342 8.74992 6.99992 8.74992Z"
                      stroke="#191200"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </div>
            {/* Group the related elements in a layout container. It arranges children with flexbox, spaces children across the available width, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
            <div className="flex justify-between items-center self-stretch flex-grow-0 flex-shrink-0 overflow-hidden">
              {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis. */}
              <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-3">
                <div className="flex justify-center items-center flex-grow-0 flex-shrink-0 relative">
                  <div className="flex-grow-0 flex-shrink-0 w-5 h-5 relative overflow-hidden rounded-md bg-white border border-[#d0d5dd]" />
                </div>
                <p className="flex-grow-0 flex-shrink-0 text-sm text-left capitalize text-[#191200]">
                  Remember me
                </p>
              </div>
              <div className="flex justify-center items-center flex-grow-0 flex-shrink-0 px-4 rounded-[100px]">
                <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5">
                  <p className="flex-grow-0 flex-shrink-0 text-sm font-medium text-left uppercase text-[#6b510b]">
                    forgot password?
                  </p>
                </div>
              </div>
            </div>
            <div className="flex justify-center items-center self-stretch flex-grow-0 flex-shrink-0 h-10  px-2 rounded-[100px] bg-[#ffc019] cursor-pointer"
            onClick={TsignIn}>
              <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-2">
                <p className="flex-grow-0 flex-shrink-0 text-xs font-medium text-left uppercase text-[#191200]">
                  login
                </p>
              </div>
            </div>
          </div>
          {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis. */}
          <div className="flex justify-center items-center self-stretch flex-grow-0 flex-shrink-0 relative">
            <p className="flex-grow-0 flex-shrink-0 text-base text-center text-[#95928a]">
              Already have an account?
            </p>
            <div className="flex justify-center items-center flex-grow-0 flex-shrink-0 px-1 rounded-[100px]">
              <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5">
                <p className="flex-grow-0 flex-shrink-0 text-[10px] font-medium text-left uppercase text-[#6b510b]">
                  sign up
                  </p>
                  </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
  )
};
}
// Export LoginModal as the default value of this module.
export default LoginModal;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - WRONG LOGIN PROVIDERS
// ------------------------------------------------------------
// The Facebook button calls Google signIn, and the phone button calls the
// email/password TsignIn handler.
//
// ISSUE 2 - SIDE EFFECTS DURING RENDER
// ------------------------------------------------------------
// Redux dispatch and router.push run directly in the user conditional during
// render. Move them into appropriate effects.
//
// ISSUE 3 - AUTH STATE AND PHOTO FIELD
// ------------------------------------------------------------
// useAuthState is destructured into loading even though the first value is the
// current user; Firebase provides photoURL while the code reads photoUrl.
//
// ISSUE 4 - LOGIN ERROR FEEDBACK
// ------------------------------------------------------------
// Google sign-in lacks catch and email errors are assigned to variables but
// not shown.
//
// ISSUE 5 - PASSWORD INPUT IS VISIBLE
// ------------------------------------------------------------
// The password field uses type="text", so the entered credential is visible
// rather than masked. Use type="password" and type="email" for the email
// field to enable appropriate browser input behavior.
//
// ISSUE 6 - AUTH OBSERVER LIFETIME
// ------------------------------------------------------------
// Auth subscription is mounted with the modal, so direct navigation or reload
// may not restore Redux user information.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
