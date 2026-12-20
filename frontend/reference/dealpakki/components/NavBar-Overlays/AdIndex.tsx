// Purpose. Coordinates the multi-step ad workflow.
import React, { useState } from "react";
// Import AdModal from ./AdModal so this file can reuse that local module.
import AdModal from "./AdModal";
// Import AdImage from ./AdImage so this file can reuse that local module.
import AdImage from "./AdImage";
// Import AdExchange from ./AdExchange so this file can reuse that local module.
import AdExchange from "./AdExchange";
// Import file selection and drop handling utilities.
import { useDropzone } from "react-dropzone";
// Import Axios for making HTTP requests.
import axios from "axios";
// Import AdPosted from ./AdPosted so this file can reuse that local module.
import AdPosted from './AdPosted';
// Import Redux hooks and providers for shared frontend state.
import { useSelector } from 'react-redux';

// const AdIndex = ({closeModal}) => {


const backendEndpoint = process.env.NEXT_PUBLIC_BACKEND_ENDPOINT;
// State holds the current step, shared form, and submission result.
const AdIndex = ({ closeModal }) => {
  // React stores apiCallSuccess across renders. setApiCallSuccess updates the state and requests a render.
  const [apiCallSuccess, setApiCallSuccess] = useState(false);
  // React stores step across renders. setStep updates the state and requests a render.
  const [step, setStep] = useState(1);
  // React stores formData across renders. setFormData updates the state and requests a render.
  const [formData, setFormData] = useState({
    title: "",
    imageList: [],
    mainCategory: "",
    subCategory: "",
    price: "",
    exchange: false,
    description: "",
  });
  // React stores showAdModal across renders. setShowAdModal updates the state and requests a render.
  const [showAdModal, setShowAdModal] = useState(true);
  // React stores showAdImageModal across renders. setShowAdImageModal updates the state and requests a render.
  const [showAdImageModal, setShowAdImageModal] = useState(false);
  // React stores showAdExModal across renders. setShowAdExModal updates the state and requests a render.
  const [showAdExModal, setShowAdExModal] = useState(false);

  // Step handlers change the visible panel.
  const handlePrevStep = () => {
    // Only run this branch when step > 1 evaluates to true.
    if (step > 1) {
      // Call setStep to update step state.
      setStep(step - 1);
    }
  };

  // Define the next step event handler. Its body performs the action when the event occurs.
  const handleNextStep = () => {
    // Only run this branch when step < 3 evaluates to true.
    if (step < 3) {
      // Call setStep to update step state.
      setStep(step + 1);
    }
  };

  

  // Disabled Redux lookup of the signed-in user ID. The active submission code below constructs the payload using fixed seller information.
  // const userUid = useSelector((state) => state.user.uid);
  // console.log(userUid);

  // handleFormSubmit builds and sends the product payload.
  const handleFormSubmit = async () => {
    // Write diagnostic information to the developer console.
    console.log(
      "🚀 ~ file: AdIndex.tsx:32 ~ handlePlaceAd ~ handlePlaceAd:",
      formData
    );
    // Set payload to an object with 14 fields.
    const payload = {
      title: formData?.title,
            mainCategory: formData?.mainCategory,
            subCategory: formData?.subCategory,
            place: 'Islamabad',
            price: formData?.price,
            postedByUser: 'postedByUser',
            exchange: formData?.exchange,
            comments: 'comments',
            bids: [],
            dateAdded: Date.now(),
            featured: true,
            description: formData?.description,
            s3_url: formData?.imageList,
            searchMeta: []
    }

    // Attempt the enclosed operations and handle any thrown error in the catch block.
    try {
      await axios.post(`${backendEndpoint}/api/v1/products/`, payload);
      // Call setApiCallSuccess to update api call success state.
      setApiCallSuccess(true);
    } catch (error) {
      // Write diagnostic information to the developer console.
      console.log("🚀 ~ file: AdIndex.tsx:58 ~ handlePlaceAd ~ error:", error.response.data)
    }
  };

  // Write diagnostic information to the developer console.
  console.log("formData", formData);

  // The JSX picks the active step or success panel.
  return (
    <div>
      {/* Render the section heading. */}
      <h1>App Component</h1>
      <div>
        {/* Render this section only when the condition before && is truthy. */}
        {step === 1 && (
          <AdModal
            setFormData={setFormData}
            formData={formData}
            closeModal={closeModal}
            handleNextStep={handleNextStep}
          />
        )}
        {/* Render this section only when the condition before && is truthy. */}
        {step === 2 && (
          <AdImage
            formData={formData}
            setFormData={setFormData}
            closeModal={closeModal}
            handleNextStep={handleNextStep}
            handlePrevStep={handlePrevStep}
          />
        )}
        {/* Choose which JSX section to render based on the condition. */}
        {step === 3 &&
          (apiCallSuccess ? (
            <AdPosted closemodal={closeModal} />
          ) : (
            <AdExchange
              closeModal={closeModal}
              handlePrevStep={handlePrevStep}
              formData={formData}
              setFormData={setFormData}
              handleNextStep={handleFormSubmit}
            />
          ))}
      </div>
    </div>
  );
};
// }

export default AdIndex;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - MISSING TOKEN
// ------------------------------------------------------------
// axios.post supplies no Firebase token although the mounted product creation
// route requires one. The request normally fails with HTTP 401.
//
// ISSUE 2 - HARDCODED SELLER AND LOCATION
// ------------------------------------------------------------
// The payload fixes place to Islamabad, postedByUser to a placeholder and
// featured to true. Use actual authenticated seller and form values.
//
// ISSUE 3 - INVALID COMMENTS TYPE
// ------------------------------------------------------------
// comments is a string while the product model expects a collection of
// comments.
//
// ISSUE 4 - SUBMISSION ERRORS
// ------------------------------------------------------------
// error.response.data can throw on network failure. No visible error or
// duplicate-submit prevention is provided.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
