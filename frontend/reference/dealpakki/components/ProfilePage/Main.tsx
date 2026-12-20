// Purpose. Displays and edits profile details.
import React from "react";
// Import React components and hooks for rendering and state.
import { useRef } from "react";
// Import SideBar from ./SideBar so this file can reuse that local module.
import SideBar from "./SideBar";
// Import React components and hooks for rendering and state.
import { useState, useEffect } from "react";
// Import Redux hooks and providers for shared frontend state.
import { useSelector } from "react-redux";
// Import Axios for making HTTP requests.
import axios from "axios";
// Import { RootState } from ../../context/auth/store so this file can reuse that local module.
import { RootState } from "../../context/auth/store";

//api call

const backendEndpoint = process.env.NEXT_PUBLIC_BACKEND_ENDPOINT;

// Redux selector and component state provide the user and editable fields.
const ProfilePageContent = () => {
  // Read the selected value from the shared Redux store and subscribe to changes.
  const userAttributes = useSelector((state: RootState) => state.user);

  // Set headers to an object with one field.
  const headers = {
    Authorization: `${userAttributes.uid}`,
  };

  // Write diagnostic information to the developer console.
  console.log(headers)
  // Write diagnostic information to the developer console.
  console.log(userAttributes.email)
  // Write diagnostic information to the developer console.
  console.log(userAttributes.displayName)

  // React stores apiCallSuccess across renders. setApiCallSuccess updates the state and requests a render.
  const [apiCallSuccess, setApiCallSuccess] = useState(false);
  // React stores formData across renders. setFormData updates the state and requests a render.
  const [formData, setFormData] = useState({
    displayName: "",
    email: "",
    phone: "",
    address: "",
  });

  // React stores response across renders. setResponse updates the state and requests a render.
  const [response, setResponse] = useState(null);
  // React stores error across renders. setError updates the state and requests a render.
  const [error, setError] = useState(null);

  // The submit handler constructs and posts a payload.
  const handleFormSubmit = async () => {
    // Write diagnostic information to the developer console.
    console.log(
      "🚀 ~ file: Main.tsx:32 ~ handleProfileChange ~ handleProfile:",
      formData
    );
    // Set payload to an object with 5 fields.
    const payload = {
      email: userAttributes.email,
      displayName: userAttributes.displayName,
      dateAdded: Date.now(),
      phone: "",
      searchMeta: [],
    };

    // Attempt the enclosed operations and handle any thrown error in the catch block.
    try {
      await axios.post(`${backendEndpoint}/api/v1/user/signup`, payload, {
        headers,
      });
      // Call setApiCallSuccess to update api call success state.
      setApiCallSuccess(true);
    } catch (error) {
      // Write diagnostic information to the developer console.
      console.log(
        "🚀 ~ file: AdIndex.tsx:58 ~ handlePlaceAd ~ error:",
        error.response.data
      );
    }
  };

  // Write diagnostic information to the developer console.
  console.log("formData", formData);

  // Keep a reference across renders without triggering a render when it changes.
  const fileInputRef = useRef(null);

  // Define the image click event handler. Its body performs the action when the event occurs.
  const handleImageClick = () => {
    // The ref and file handlers support the avatar input.
    fileInputRef.current.click();
  };

  // Define the image change event handler receiving event. Its body performs the action when the event occurs.
  const handleImageChange = (event) => {
    // Set file to event.target.files[0].
    const file = event.target.files[0];

    // Only run this branch when file evaluates to true.
    if (file) {
      // Set imageUrl to the result of URL.createObjectURL(file).
      const imageUrl = URL.createObjectURL(file);
      // Set image to the result of document.getElementById('profile-image').
      const image = document.getElementById('profile-image');
      // Only run this branch when image instanceof HTMLImageElement evaluates to true.
      if (image instanceof HTMLImageElement) {
        // Assign imageUrl to image.src.
        image.src = imageUrl;
      }
    }
  };

  // JSX renders the profile and form controls.
  return (
    <div className="flex flex-col justify-start items-start self-stretch flex-grow overflow-hidden gap-4 pl-6 pr-10 pt-10 bg-white">
      <div className="flex justify-start items-center self-stretch flex-grow-0 flex-shrink-0 gap-2.5">
        <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative">
          <p className="flex-grow-0 flex-shrink-0 text-2xl font-medium text-left capitalize text-black">
            My Profile
          </p>
        </div>
      </div>
      {/* Group the related elements in a layout container. It arranges children vertically, spaces children across the available width, aligns items on the cross axis. */}
      <div className="flex flex-col justify-between items-center self-stretch flex-grow">
        {/* Group the related elements in a layout container. It arranges children vertically, aligns items on the cross axis. */}
        <div className="flex flex-col justify-center items-center flex-grow-0 flex-shrink-0 relative gap-4">
          {/* Render the label describing the associated form control. */}
          <label className="flex-grow-0 flex-shrink-0 w-[150px] h-[150px] relative rounded-[100px]">
            {/* Display the image from "/user1-1.jpeg". */}
            <img
              id="profile-image"
              src="/user1-1.jpeg" // Your current profile picture
              className="w-[150px] h-[150px] absolute left-[-0.43px] top-[11.07px] rounded-[77px] object-cover cursor-pointer"
              style={{ pointerEvents: "none" }}
            />
            {/* Render the input control with input type "file" with a change handler. */}
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              style={{ display: "none" }}
              onChange={handleImageChange}
            />
            <div className="flex justify-start items-center h-10 absolute left-[92.5px] top-[118px] px-2 rounded-[100px] bg-[#ffc019] cursor-pointer">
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
                    d="M14.1667 2.49993C14.3856 2.28106 14.6454 2.10744 14.9314 1.98899C15.2173 1.87054 15.5238 1.80957 15.8334 1.80957C16.1429 1.80957 16.4494 1.87054 16.7353 1.98899C17.0213 2.10744 17.2812 2.28106 17.5 2.49993C17.7189 2.7188 17.8925 2.97863 18.011 3.2646C18.1294 3.55057 18.1904 3.85706 18.1904 4.16659C18.1904 4.47612 18.1294 4.78262 18.011 5.06859C17.8925 5.35455 17.7189 5.61439 17.5 5.83326L6.25002 17.0833L1.66669 18.3333L2.91669 13.7499L14.1667 2.49993Z"
                    stroke="#191200"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
          </label>
          {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis. */}
          <div className="flex justify-center items-center flex-grow-0 flex-shrink-0 relative gap-2">
            {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
            <svg
              width={19}
              height={18}
              viewBox="0 0 19 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="flex-grow-0 flex-shrink-0 w-[18px] h-[18px] relative"
              preserveAspectRatio="xMidYMid meet"
            >
              <path
                d="M1.25 15.75H17.75L9.5 1.5L1.25 15.75ZM10.25 13.5H8.75V12H10.25V13.5ZM10.25 10.5H8.75V7.5H10.25V10.5Z"
                fill="#6B510B"
              />
            </svg>
            {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, uses rounded corners. */}
            <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 h-10 relative rounded-[100px]">
              <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5">
                <p className="flex-grow-0 flex-shrink-0 text-sm font-medium text-left uppercase text-[#6b510b]">
                  Verify Your Account For Better Results
                </p>
              </div>
              {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
              <svg
                width={17}
                height={16}
                viewBox="0 0 17 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="flex-grow-0 flex-shrink-0 w-4 h-4 relative"
                preserveAspectRatio="none"
              >
                <path
                  d="M6.5 12L10.5 8L6.5 4"
                  stroke="#8C6A0E"
                  stroke-width="1.33333"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>
          </div>
          <div className="flex flex-col justify-center items-center flex-grow-0 flex-shrink-0 gap-2">
            {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis. */}
            <div className="flex justify-center items-center flex-grow-0 flex-shrink-0 relative">
              <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative overflow-hidden gap-[7.272728443145752px]">
                {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
                <svg
                  width={17}
                  height={17}
                  viewBox="0 0 17 17"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="flex-grow-0 flex-shrink-0 w-4 h-4 relative"
                  preserveAspectRatio="xMidYMid meet"
                >
                  <path
                    d="M8.50004 1.8335C4.82004 1.8335 1.83337 4.82016 1.83337 8.50016C1.83337 12.1802 4.82004 15.1668 8.50004 15.1668C12.18 15.1668 15.1667 12.1802 15.1667 8.50016C15.1667 4.82016 12.18 1.8335 8.50004 1.8335ZM7.16671 11.8335L3.83337 8.50016L4.77337 7.56016L7.16671 9.94683L12.2267 4.88683L13.1667 5.8335L7.16671 11.8335Z"
                    fill="#328C0E"
                  />
                </svg>
              </div>
              <p className="flex-grow-0 flex-shrink-0 text-base text-left capitalize text-[#266b0b]">
                Account Verified
              </p>
            </div>
          </div>
        </div>
        {/* Group the related elements in a layout container. It arranges children vertically, spaces children across the available width. */}
        <div className="flex flex-col justify-between items-start self-stretch flex-grow">
          <div className="flex flex-col justify-start items-start flex-grow-0 flex-shrink-0 w-[350px] gap-2.5 p-2.5 rounded-[10px]">
            <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative gap-2.5">
              <p className="flex-grow-0 flex-shrink-0 text-sm text-left capitalize text-[#171000]">
                Name
              </p>
              <div className="flex justify-start items-center self-stretch flex-grow-0 flex-shrink-0 h-10 relative gap-2.5 pl-[15px] pr-[75px] py-3 rounded-[100px] bg-white border border-[#e8e7e6]">
                <div className="flex-grow-0 flex-shrink-0 w-[145px] text-xs text-left capitalize text-[#95928a]">
                  {/* Render the input control with input type 'text' and bind its value to {formData.displayName} with a change handler. */}
                  <input className='input-field_p'
                  type='text'
                  required
                  placeholder='Enter your name'
                  value={formData.displayName}
                  onChange={(e) => setFormData({...formData,displayName:e.target.value})}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-start items-start flex-grow-0 flex-shrink-0 w-[350px] gap-2.5 p-2.5 rounded-[10px]">
            <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative gap-2.5">
              <p className="flex-grow-0 flex-shrink-0 text-sm text-left capitalize text-[#171000]">
                Email
              </p>
              <div className="flex justify-start items-center self-stretch flex-grow-0 flex-shrink-0 h-10 relative gap-2.5 pl-[15px] pr-[75px] py-3 rounded-[100px] bg-white border border-[#e8e7e6]/70">
                <div className="flex-grow-0 flex-shrink-0 w-[145px] text-s text-left capitalize text-[#b8b6b0]/60">
                  {/* Render the input control with input type 'email' and bind its value to {formData.email} with a change handler. */}
                  <input className='input-field_p'
                  type='email'
                  required
                  placeholder='Enter your email address'
                  value={formData.email}
                  onChange={(e) => setFormData({...formData,email:e.target.value})}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-start items-start flex-grow-0 flex-shrink-0 w-[350px] gap-2.5 p-2.5 rounded-[10px]">
            <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative gap-2.5">
              <p className="flex-grow-0 flex-shrink-0 text-sm text-left capitalize text-[#171000]">
                Mobile Number
              </p>
              <div className="flex justify-start items-center self-stretch flex-grow-0 flex-shrink-0 h-10 relative gap-2.5 pl-[15px] pr-[75px] py-3 rounded-[100px] bg-white border border-[#e8e7e6]">
                <div className="flex-grow-0 flex-shrink-0 w-[145px] text-xs text-left capitalize text-[#95928a]">
                  {/* Render the input control with input type 'phone' and bind its value to {formData.phone} with a change handler. */}
                  <input className='input-field_p'
                  type='phone'
                  required
                  placeholder='Enter your Phone Number'
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData,phone:e.target.value})}/>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-start items-start flex-grow-0 flex-shrink-0 w-[350px] gap-2.5 p-2.5 rounded-[10px]">
            <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative gap-2.5">
              <p className="flex-grow-0 flex-shrink-0 text-sm text-left capitalize text-[#171000]">
                Address
              </p>
              <div className="flex justify-start items-center self-stretch flex-grow-0 flex-shrink-0 h-10 relative gap-2.5 pl-[15px] pr-[75px] py-3 rounded-[100px] bg-white border border-[#e8e7e6]">
                <div className="flex-grow-0 flex-shrink-0 text-xs text-left capitalize text-[#95928a]">
                  {/* Render the input control with input type 'text' and bind its value to {formData.address} with a change handler. */}
                  <input className='input-field_p'
                  type='text'
                  required
                  placeholder='Enter your address'
                  value={formData.address}
                  onChange={(e) => setFormData({...formData,address:e.target.value})}/>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
        <div className="flex justify-end items-center self-stretch flex-grow-0 flex-shrink-0 overflow-hidden gap-4 py-4">
          {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, uses rounded corners. */}
          <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 h-10 relative px-2 rounded-[100px] bg-white border border-[#e8e7e6]">
            <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-2">
              <p className="flex-grow-0 flex-shrink-0 text-xs font-medium text-left uppercase text-[#6b510b]">
                Discard Changes
              </p>
            </div>
            {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
            <svg
              width={16}
              height={16}
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="flex-grow-0 flex-shrink-0 w-4 h-4 relative"
              preserveAspectRatio="none"
            >
              <path
                d="M6 12L10 8L6 4"
                stroke="#8C6A0E"
                stroke-width="1.33333"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, uses rounded corners. */}
          <div
            className="flex justify-start items-center flex-grow-0 flex-shrink-0 h-10 relative px-2 rounded-[100px] bg-[#ffc019] cursor-pointer"
            onClick={handleFormSubmit}
          >
            <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-2">
              <p className="flex-grow-0 flex-shrink-0 text-xs font-medium text-left uppercase text-[#191200]">
                Save Changes
              </p>
            </div>
            {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
            <svg
              width={16}
              height={16}
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="flex-grow-0 flex-shrink-0 w-4 h-4 relative"
              preserveAspectRatio="none"
            >
              <path
                d="M6 12L10 8L6 4"
                stroke="#191200"
                stroke-width="1.33333"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

// Export ProfilePageContent as the default value of this module.
export default ProfilePageContent;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - INCORRECT API PATH
// ------------------------------------------------------------
// The submit handler POSTs /api/v1/user/signup; the backend mounts POST
// /api/v1/user and PATCH /api/v1/user/:id. The request targets an absent
// route.
//
// ISSUE 2 - INCORRECT TOKEN
// ------------------------------------------------------------
// Authorization is the UID rather than a Firebase ID token. Protected
// endpoints require the verified token.
//
// ISSUE 3 - EDITED FIELDS NOT SAVED
// ------------------------------------------------------------
// Payload uses Redux email and displayName, empty phone and no address instead
// of edited formData.
//
// ISSUE 4 - AVATAR ONLY PREVIEWED
// ------------------------------------------------------------
// An object URL updates the image but is never uploaded or persisted; previous
// object URLs are not revoked.
//
// ISSUE 5 - ERROR AND PERSONAL DATA LOGS
// ------------------------------------------------------------
// error.response.data can throw when there is no response. User details and
// headers are logged without useful UI feedback.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
