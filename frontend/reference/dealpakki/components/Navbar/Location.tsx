// Purpose. Provides current-location lookup and place selection.
// "use client"

// Disabled earlier location dropdown implementation. It used local open/closed state, a manually selected location and search text. The active implementation below uses Google Places predictions and browser geolocation.
// import React, { useState } from 'react';
// import axios from 'axios';
// import { useEffect } from 'react';
// import Geocode from 'react-geocode';

// const Location = () => {
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);
//   const [selectedLocation, setSelectedLocation] = useState('All');
//   const [searchInput, setSearchInput] = useState('');

//   const toggleDropdown = () => {
//     setIsDropdownOpen(!isDropdownOpen);
//   };

//   const handleLocationSelect = (location: React.SetStateAction<string>) => {
//     setSelectedLocation(location);
//     setIsDropdownOpen(false);
//   };



  


//   return (
//     <div className="flex flex-col justify-center items-center flex-grow-0 flex-shrink-0 gap-2.5 rounded-[10px]">
//       <button
//         className="flex flex-col justify-center items-center flex-grow-0 flex-shrink-0 gap-2.5"
//         onClick={toggleDropdown}
//         aria-expanded={isDropdownOpen}
//       >
//         <div className="flex justify-center items-center flex-grow-0 flex-shrink-0 h-10 relative gap-2.5 px-[15px] mt-[15px] rounded-[100px] bg-white border ${isDropdownOpen ? 'border-[#e8e7e6]' : 'border-[#b8b6b0]/100'}">
//         <svg
// width="24"
// height="24"
// viewBox="0 0 24 24"
// fill="none"
// xmlns="http://www.w3.org/2000/svg"
// className="flex-grow-0 flex-shrink-0 w-6 h-6 relative"
// preserveAspectRatio="none"
// >
// <g clip-path="url(#clip0_5_4014)">
//   <path
//     d="M12 24C18.6274 24 24 18.6274 24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 18.6274 5.37258 24 12 24Z"
//     fill="#F0F0F0"
//   ></path>
//   <path
//     d="M0.000244141 12.0002C0.000244141 16.5487 2.53098 20.5059 6.26111 22.5411V1.45929C2.53098 3.49455 0.000244141 7.4517 0.000244141 12.0002Z"
//     fill="#F0F0F0"
//   ></path>
//   <path
//     d="M11.9996 0.000793457C9.92073 0.000793457 7.96539 0.529684 6.2605 1.45987V22.5417C7.96539 23.4719 9.92073 24.0008 11.9996 24.0008C18.627 24.0008 23.9996 18.6282 23.9996 12.0008C23.9996 5.37342 18.627 0.000793457 11.9996 0.000793457Z"
//     fill="#496E2D"
//   ></path>
//   <path
//     d="M17.1308 13.9861C15.6127 15.083 13.4927 14.7415 12.3958 13.2234C11.2989 11.7053 11.6403 9.58533 13.1585 8.48846C13.6318 8.14646 14.1637 7.94428 14.7048 7.87402C13.6638 7.71835 12.5634 7.95291 11.6429 8.61802C9.77449 9.96811 9.35416 12.5772 10.7042 14.4458C12.0543 16.3142 14.6634 16.7345 16.5319 15.3843C17.4525 14.7192 18.0207 13.7483 18.1997 12.711C17.9631 13.2025 17.6042 13.644 17.1308 13.9861Z"
//     fill="#F0F0F0"
//   ></path>
//   <path
//     d="M17.0661 7.82721L17.9213 8.74882L19.0621 8.22044L18.4498 9.31844L19.3049 10.2401L18.0713 9.9971L17.4591 11.0952L17.309 9.84691L16.0754 9.60386L17.2162 9.07549L17.0661 7.82721Z"
//     fill="#F0F0F0"
//   ></path>
// </g>
// <defs>
//   <clipPath id="clip0_5_4014"><rect width="24" height="24" fill="white"></rect></clipPath>
// </defs>
// </svg>
//           <div className="flex justify-center items-center self-stretch flex-grow-0 flex-shrink-0 relative gap-2.5">
//             <p className="flex-grow-0 flex-shrink-0 text-xs text-left capitalize text-[#191200]">
//               {selectedLocation}
//             </p>
//           </div>
//         </div>
//       </button>
//       <div className="relative">
//         {isDropdownOpen && (
//           <div className="absolute top-[100%] left-[-64px] z-10 w-[221.5px] gap-2 p-2.5 rounded-[5px]">
//             <div className="flex justify-start items-start w-[210px] gap-2 p-2.5 rounded-[5px] bg-white">
//               <div className="flex justify-start items-center self-stretch flex-grow relative gap-[7.5px] px-[11.25px] py-[7.5px] rounded-[75px] bg-white border-[0.75px] border-[#b8b6b0]/70">
//               <svg
//               width={11}
//               height={11}
//               viewBox="0 0 11 11"
//               fill="none"
//               xmlns="http://www.w3.org/2000/svg"
//               className="flex-grow-0 flex-shrink-0 w-[10.5px] h-[10.5px] relative"
//               preserveAspectRatio="xMidYMid meet"
//             >
//               <path
//                 d="M9.1875 9.6875L7.28437 7.78437M8.3125 5.3125C8.3125 7.2455 6.7455 8.8125 4.8125 8.8125C2.8795 8.8125 1.3125 7.2455 1.3125 5.3125C1.3125 3.3795 2.8795 1.8125 4.8125 1.8125C6.7455 1.8125 8.3125 3.3795 8.3125 5.3125Z"
//                 stroke="#101828"
//                 stroke-width="0.75"
//                 stroke-linecap="round"
//                 stroke-linejoin="round"
//               />
//             </svg>
//                 <input
//                   className="input-field_loc flex-grow-0 flex-shrink-0 w-[108.75px] text-[9px] text-left capitalize text-[#b8b6b0] placeholder:"
//                   placeholder="Search..."
//                   value={searchInput}
//                   onChange={(e) => setSearchInput(e.target.value)}
//                 />
//               </div>
//             </div>
//             <div className="flex flex-col justify-start items-start flex-grow">
//               <div className={`flex justify-start items-center self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-2.5 p-2.5 bg-white ${selectedLocation === 'Karachi, PK' ? 'bg-[#e8e7e6]' : ''}`} onClick={() => handleLocationSelect('Karachi, PK')} onMouseOver={(e) => e.target.classList.add('cursor-pointer')} onMouseLeave={(e) => e.target.classList.remove('cursor-pointer')}>
//                 <p className="flex-grow-0 flex-shrink-0 text-xs text-left capitalize text-[#191200]">Karachi, PK</p>
//               </div>
//               <div className={`flex justify-start items-center self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-2.5 p-2.5 bg-white ${selectedLocation === 'Lahore, PK' ? 'bg-[#e8e7e6]' : ''}`} onClick={() => handleLocationSelect('Lahore, PK')} onMouseOver={(e) => e.target.classList.add('cursor-pointer')} onMouseLeave={(e) => e.target.classList.remove('cursor-pointer')}>
//                 <p className="flex-grow-0 flex-shrink-0 text-xs text-left capitalize text-[#191200]">Lahore, PK</p>
//               </div>
//               <div className={`flex justify-start items-center self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-2.5 p-2.5 bg-white ${selectedLocation === 'Multan, PK' ? 'bg-[#e8e7e6]' : ''}`} onClick={() => handleLocationSelect('Multan, PK')} onMouseOver={(e) => e.target.classList.add('cursor-pointer')} onMouseLeave={(e) => e.target.classList.remove('cursor-pointer')}>
//                 <p className="flex-grow-0 flex-shrink-0 text-xs text-left capitalize text-[#191200]">Multan, PK</p>
//               </div>
//               <div className={`flex justify-start items-center self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-2.5 p-2.5 bg-white ${selectedLocation === 'Faisalabad, PK' ? 'bg-[#e8e7e6]' : ''}`} onClick={() => handleLocationSelect('Faisalabad, PK')} onMouseOver={(e) => e.target.classList.add('cursor-pointer')} onMouseLeave={(e) => e.target.classList.remove('cursor-pointer')}>
//                 <p className="flex-grow-0 flex-shrink-0 text-xs text-left capitalize text-[#191200]">Faisalabad, PK</p>
//               </div>
//               <div className={`flex justify-start items-center self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-2.5 p-2.5 bg-white ${selectedLocation === 'Quetta, PK' ? 'bg-[#e8e7e6]' : ''}`} onClick={() => handleLocationSelect('Quetta, PK')} onMouseOver={(e) => e.target.classList.add('cursor-pointer')} onMouseLeave={(e) => e.target.classList.remove('cursor-pointer')}>
//                 <p className="flex-grow-0 flex-shrink-0 text-xs text-left capitalize text-[#191200]">Quetta, PK</p>
//               </div>
//               {/* Add other location options here */}
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Location;


"use client"

// Import React components and hooks for rendering and state.
import { useState,useEffect } from "react";
// Import usePlacesService from the react-google-autocomplete/lib/usePlacesAutocompleteService package.
import usePlacesService from "react-google-autocomplete/lib/usePlacesAutocompleteService";
// Import the select dropdown widget.
import Select from 'react-select';
// Import Axios for making HTTP requests.
import axios from 'axios';

// Read the public environment configuration used by the browser.
const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_API_KEY

// Define the Location React component. It returns the interface rendered by its caller.
const Location = () => {
  // Extract placesService, placePredictions, getPlacePredictions, isPlacePredictionsLoading from the result of usePlacesService({ apiKey: API_KEY, debounce: 500, options: { componentRestrictions: { country: ["pk"], } } }) for use as local variables.
  const {
    placesService,
    placePredictions,
    getPlacePredictions,
    isPlacePredictionsLoading,
  } = usePlacesService({
    apiKey: API_KEY,
    debounce: 500,
    options: {
      componentRestrictions: {
        country: ["pk"],
      }
    } 
  });


  // React stores currentValue across renders. setCurrentValue updates the state and requests a render.
  const [currentValue,setCurrentValue] = useState('')
  // React stores currentLocation across renders. setCurrenLocation updates the state and requests a render.
  const [currentLocation,setCurrenLocation] = useState('')
  
  // The effect requests coordinates and reverse-geocodes them.
  useEffect(() => {
    // Only run this branch when navigator.geolocation evaluates to true, the else branch handles the other case.
    if (navigator.geolocation) {
      // Call navigator.geolocation.getCurrentPosition with the supplied arguments to perform this operation.
      navigator.geolocation.getCurrentPosition(success, error);
    } else {
      // Write diagnostic information to the developer console.
      console.log("Geolocation not supported");
    }
    
    // Define success with position. The body runs when the function is called.
    async function success(position) {
      // Set latitude to position.coords.latitude.
      const latitude = position.coords.latitude;
      // Set longitude to position.coords.longitude.
      const longitude = position.coords.longitude;
      // Write diagnostic information to the developer console.
      console.log(`address ->> Latitude: ${latitude}, Longitude: ${longitude}`);

      // The setup feeds a browser API key into the location client.
      try {
        // Wait for an HTTP GET request to `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${API_KEY}` and store the result in response.
        const response = await axios.get(
          `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${API_KEY}`
        );

        // Only run this branch when response.data.results.length > 0 evaluates to true.
        if (response.data.results.length > 0) {
          // Set address to response.data.results.
          const address = response.data.results
          // Set neighborhood to a subset of address containing entries that satisfy the callback.
          const neighborhood = address.filter(item => item.types.includes("neighborhood"))
          // Set sublocality_level_2 to a subset of neighborhood[0].address_components containing entries that satisfy the callback.
          const sublocality_level_2 = neighborhood[0].address_components.filter(item => item.types.includes("sublocality_level_2"))
          // Set sublocality_level_1 to a subset of neighborhood[0].address_components containing entries that satisfy the callback.
          const sublocality_level_1 = neighborhood[0].address_components.filter(item => item.types.includes("sublocality_level_1"))
          // Set locality to a subset of neighborhood[0].address_components containing entries that satisfy the callback.
          const locality = neighborhood[0].address_components.filter(item => item.types.includes("locality"))
          // Set finalName to a string assembled from sublocality_level_2[0]?.short_name || '', sublocality_level_1[0]?.short_name || '', locality[0].short_name || ''.
          const finalName = `${sublocality_level_2[0]?.short_name || ''} ${sublocality_level_1[0]?.short_name || ''} ${locality[0].short_name || ''}`

          // Call setCurrenLocation to update the current location state.
          setCurrenLocation(finalName)
          // Call setCurrentValue to update current value state.
          setCurrentValue(finalName)

          // Write diagnostic information to the developer console.
          console.log("🚀 ~ file: Location.tsx:48 ~ success ~ address:", address)
        }
      } catch (error) {
        // Write diagnostic information to the developer console.
        console.error('Error fetching location:', error);
      }
    }
    
    // Define error. The body runs when the function is called.
    function error() {
      // Write diagnostic information to the developer console.
      console.log("Unable to retrieve your location");
    }
  },[])

  // Define promiseOptions, accepting value. The function runs when called.
  const promiseOptions = (value) => {
    // Only run this branch when value?.length >= 3 evaluates to true.
    if(value?.length >= 3){
      // Call getPlacePredictions with the supplied arguments to perform this operation.
      getPlacePredictions({ input: value });
    }
  }

  // Define the change event handler receiving selectedOption. Its body performs the action when the event occurs.
  const handleChange = (selectedOption) => {
    // Call setCurrentValue to update current value state.
    setCurrentValue(selectedOption)
  };
  
  // Set options to a list of 2 entries.
  const options  = [{label: currentLocation ,value: currentLocation },...placePredictions.map(place => ({value: place?.description , label: place?.description}))]
  
  // Write diagnostic information to the developer console.
  console.log("🚀 ~ file: Location.tsx:25 ~ currentValue:", currentLocation)
  // The option loader exposes place predictions and the change handler updates the selection.
  return (
    <div style={{minWidth: '300px'}}>
        {/* Render the reusable Select component with placeholder, defaultInputValue, isClearable, isLoading, onInputChange, onChange, options props. */}
        <Select placeholder="Location..." defaultInputValue={currentLocation}  isClearable isLoading={isPlacePredictionsLoading} onInputChange={promiseOptions} onChange={handleChange} options={options} />
    </div>
  );
};

// Export Location as the default value of this module.
export default Location;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - UNSAFE ARRAY ACCESS
// ------------------------------------------------------------
// neighborhood[0].address_components and locality[0].short_name are accessed
// without checking the filtered arrays. Valid geocoding responses can throw.
//
// ISSUE 2 - INCONSISTENT SELECT VALUE
// ------------------------------------------------------------
// currentValue starts as a string but handleChange stores a select option
// object.
//
// ISSUE 3 - LOCATION NOT SHARED
// ------------------------------------------------------------
// The selection is local and is not passed to product queries or
// LocationContext.
//
// ISSUE 4 - ERROR AND DEBUG OUTPUT
// ------------------------------------------------------------
// Permission and request failures are logged without visible fallback. Remove
// unnecessary coordinate/address debug logs.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
