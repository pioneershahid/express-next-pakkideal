// Purpose. Displays the image step of the ad form.
import AdModal from './AdModal'
// Import React components and hooks for rendering and state.
import React, { useState } from 'react';
// Import file selection and drop handling utilities.
import { useDropzone } from 'react-dropzone';
// Import ImagePreview from ./ImagePreview so this file can reuse that local module.
import ImagePreview from './ImagePreview';
// Import DropzoneUploader from ../dropzone-uploader so this file can reuse that local module.
import DropzoneUploader from '../dropzone-uploader';

// State and drop/remove handlers manage local images.
// handleCallback adds an uploaded URL to the parent form.
const AdImage = ({ closeModal, handleNextStep, handlePrevStep,setFormData,formData }) => {

  // React stores uploadedFiles across renders. setUploadedFiles updates the state and requests a render.
  const [uploadedFiles, setUploadedFiles] = useState([]);

  // Define onDrop, accepting acceptedFiles. The function runs when called.
  const onDrop = (acceptedFiles) => {
    // Set filesToUpload to a section of acceptedFiles selected by index.
    const filesToUpload = acceptedFiles.slice(0, 10); // Limit to 10 files
    // Call setUploadedFiles to update uploaded files state.
    setUploadedFiles((prevFiles) => [...prevFiles, ...filesToUpload]);
  };

  // Define removeImage, accepting index. The function runs when called.
  const removeImage = (index) => {
    // Call setUploadedFiles to update uploaded files state.
    setUploadedFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
  };

  // Extract getRootProps, getInputProps from the result of useDropzone({ accept: { 'image/*': [] }, onDrop, multiple: true, // Enable multiple file selection }) for use as local variables.
  const { getRootProps, getInputProps } = useDropzone({
    accept: { 'image/*': [] },
    onDrop,
    multiple: true, // Enable multiple file selection
  });

  // Define the callback event handler receiving url. Its body performs the action when the event occurs.
  const handleCallback = (url) => {
    // Call setFormData to update form data state.
    setFormData({...formData,imageList: [...formData.imageList,url]})
  }


  // The render combines upload controls, previews, and step navigation.
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden">
      <div className="bg-black opacity-50 absolute inset-0 backdrop-blur-sm"></div>
      <div className="switch_view w-[40%] max-w-[1512px] h-[90%] relative">
        {/* Group the related elements in a layout container. It arranges children vertically, uses rounded corners. */}
        <div className="flex flex-col h-full overflow-y-auto rounded-xl bg-white">
          {/* Group the related elements in a layout container. It arranges children with flexbox, spaces children across the available width, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
          <div className="flex justify-between items-center self-stretch flex-grow-0 flex-shrink-0 h-20 relative overflow-hidden px-10 py-4 bg-white border-t-0 border-r-0 border-b border-l-0 border-[#e8e7e6]">
          <p className="flex-grow-0 flex-shrink-0 text-2xl text-left capitalize text-[#191200]">
            Place Ad
          </p>
          <div
            onClick={closeModal}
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
          {/* Group the related elements in a layout container. It arranges children vertically, aligns items on the cross axis, clips overflowing content, applies responsive visibility or layout. */}
          <div className="flex flex-col justify-center items-center self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-10 p-2">
            <p className="flex-grow-0 flex-shrink-0 text-xs text-left capitalize text-[#95928a]">
              Step 2 of 3
            </p>
            {/* Group the related elements in a layout container. It arranges children vertically, aligns items on the cross axis. */}
            <div className="flex flex-col justify-center items-center flex-grow-0 flex-shrink-0 relative gap-2.5">
            <p className="flex-grow-0 flex-shrink-0 text-xl font-medium text-left capitalize text-[#191200]">
              Ad Media
            </p>
            <p className="flex-grow-0 flex-shrink-0 text-sm text-left capitalize text-[#656054]">
              add up to 10 high quality images of your product
            </p>
          </div>
                            {/* Preview uploaded images */}
           
          <div className="flex flex-col justify-center items-center self-stretch flex-grow-0 flex-shrink-0 h-[462px] gap-2.5 px-2.5">
      {/* <div
        {...getRootProps()}
        className="flex justify-center items-center self-stretch flex-grow-0 flex-shrink-0 relative gap-2.5 px-2.5 py-8 rounded-[20px] bg-[#fff9e8] border border-[#8c6a0e] border-dashed cursor-pointer"
      >
        <input {...getInputProps()} />
        <p className="flex-grow-0 flex-shrink-0 text-base text-left capitalize">
          <span className="flex-grow-0 flex-shrink-0 text-base text-left capitalize text-[#191200]">
            {uploadedFiles.length > 0 ? (
              <span>{uploadedFiles.length} files selected</span>
            ) : (
              <span>Drag and Drop or browse files</span>
            )}
          </span>
        </p>
      </div> */}

<div className="flex justify-start items-start self-stretch flex-grow-0 flex-shrink-0 gap-6 overflow-x-auto">
            {/* Render the reusable DropzoneUploader component with handleCallback props. */}
            <DropzoneUploader handleCallback={handleCallback} />
           
            </div>
    </div>
          {/* Group the related elements in a layout container. It arranges children with flexbox, spaces children across the available width, clips overflowing content, applies responsive visibility or layout. */}
          <div 
          className="flex justify-between items-start self-stretch flex-grow-0 flex-shrink-0 h-10 overflow-hidden px-2.5">
            {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, uses rounded corners. */}
            <div onClick={handlePrevStep}
            className="flex justify-start items-center flex-grow-0 flex-shrink-0 h-10 relative px-2 rounded-[100px] bg-white border border-[#e8e7e6] cursor-pointer">
              {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
              <svg
                width={16}
                height={17}
                viewBox="0 0 16 17"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="flex-grow-0 flex-shrink-0 w-4 h-4 relative"
                preserveAspectRatio="none"
              >
                <path
                  d="M10 12.5L6 8.5L10 4.5"
                  stroke="#8C6A0E"
                  stroke-width="1.33333"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              <div 
              className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-2">
                <p className="flex-grow-0 flex-shrink-0 text-xs font-medium text-left uppercase text-[#6b510b]">
                  Prev Step
                </p>
              </div>
            </div>
            {/* Group the related elements in a layout container. It arranges children with flexbox, aligns items on the cross axis, uses rounded corners. */}
            <div 
            onClick={handleNextStep}
            className="flex justify-start items-center flex-grow-0 flex-shrink-0 h-10 relative px-2 rounded-[100px] bg-[#ffc019] cursor-pointer">
              <div 
              className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-2">
                <p className="flex-grow-0 flex-shrink-0 text-xs font-medium text-left uppercase text-[#191200]">
                  Next Step
                </p>
              </div>
              {/* Draw a vector icon using SVG geometry and the configured viewBox, dimensions and colours. */}
              <svg
                width={16}
                height={17}
                viewBox="0 0 16 17"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="flex-grow-0 flex-shrink-0 w-4 h-4 relative"
                preserveAspectRatio="none"
              >
                <path
                  d="M6 12.5L10 8.5L6 4.5"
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
      </div>
    </div>
    </div>
  )
}

// Export AdImage as the default value of this module.
export default AdImage

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - TWO IMAGE STATES
// ------------------------------------------------------------
// uploadedFiles and formData.imageList are independent. Removing local
// previews does not necessarily remove URLs in the product payload.
//
// ISSUE 2 - LIMIT PER DROP
// ------------------------------------------------------------
// slice(0, 10) limits one batch, but repeated batches can exceed ten local
// files.
//
// ISSUE 3 - STALE FORM STATE
// ------------------------------------------------------------
// The upload callback spreads captured formData, so simultaneous uploads can
// overwrite another URL. Use a functional state update.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
