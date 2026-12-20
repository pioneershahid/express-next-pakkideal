// Purpose. Loads product options for navbar search.
"use client";

// Disabled earlier search implementation. It used local dropdown visibility and a plain text input. The active AsyncSelect component below requests product suggestions from the backend.
// import { useState } from 'react';
// import SearchBarWithDropdown from '../NavBar-Overlays/SearchBar-DropDown';

// const SearchBar = () => {
//   const [dropdownVisible, setDropdownVisible] = useState(false);

//   const toggleDropdown = () => {
//     setDropdownVisible(!dropdownVisible);
//   };

//   return (
//     <div className="flex flex-col justify-start items-start flex-grow gap-2.5 p-2.5 rounded-[10px]">
//       <div className="flex flex-col justify-start items-start self-stretch flex-grow gap-2.5 p-px">
//         <div className="flex justify-between items-center self-stretch flex-grow-0 flex-shrink-0 h-10 rounded-[100px] bg-white border border-[#e8e7e6]">
//           <SearchBarWithDropdown toggleDropdown={toggleDropdown} />
//           <div className="flex justify-start items-center self-stretch flex-grow relative gap-2.5 px-[15px] py-2.5 rounded-tr-[100px] rounded-br-[100px]">
//             <input
//               className="rounded w-full py-2 px-1 text-gray-700 font-inter leading-tight focus:outline-none focus:shadow-outline"
//               id="productSearch"
//               type="text"
//               placeholder="Search 1000+ Products"
//             />
//           </div>
//         </div>
//       </div>
//       {dropdownVisible && <SearchBarWithDropdown />}
//     </div>
//   );
// };

// export default SearchBar;

import AsyncSelect from "react-select/async";
// Import the select dropdown widget.
import Select from "react-select";
// Import Axios for making HTTP requests.
import axios from "axios";

// Read the public environment configuration used by the browser.
const backendEndpoint = process.env.NEXT_PUBLIC_BACKEND_ENDPOINT;

// Define the asynchronous options loader. AsyncSelect calls this function using the text entered by the user.
const promiseOptions = async (inputValue: string) => {
  // Replace the first space with a hyphen to fit the backend search URL parameter.
  const searchParam = inputValue.replace(" ", "-");
  // Skip the backend request until the user enters at least three characters.
  if (!searchParam || searchParam?.length < 3) return;
  // Wait for the first page of search results and extract the response data returned by Axios.
  const { data } = await axios.get(
    `${backendEndpoint}/api/v1/products/search/${searchParam}/1`
  );
  // Convert each product title into the label and value expected by AsyncSelect.
  const options = data.map((item) => ({
    label: item.title,
    value: item.title,
  }));
  // promiseOptions calls the search route and maps the response to option objects.
  console.log("🚀 ~ file: SearchBar.tsx:104 ~ promiseOptions ~ data:", data);
  // Return options to the caller.
  return options;
};

// Define the SearchBar React component. It returns the interface rendered by its caller.
const SearchBar = () => {
  // SearchBar wires the loader into the async select control.
  return (
    <div className='searchbar_size'
    placeholder='Search...'>
      {/* Render the reusable AsyncSelect component with placeholder, cacheOptions, loadOptions, defaultOptions props. */}
      <AsyncSelect placeholder="Search..." cacheOptions loadOptions={promiseOptions} defaultOptions />
    </div>
  );
};

// Export SearchBar as the default value of this module.
export default SearchBar;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - SEARCH URL ENCODING
// ------------------------------------------------------------
// replace changes only the first space. Other spaces and URL characters can
// produce inconsistent search paths.
//
// ISSUE 2 - RESPONSE VALIDATION
// ------------------------------------------------------------
// The loader assumes data is an array and does not handle HTTP errors or
// unexpected shapes.
//
// ISSUE 3 - NO PRODUCT NAVIGATION
// ------------------------------------------------------------
// Options use title as both label and value and no selection handler opens a
// product. Duplicate titles are indistinguishable.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
