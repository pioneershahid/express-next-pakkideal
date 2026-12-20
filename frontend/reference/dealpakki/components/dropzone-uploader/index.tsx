// Purpose. Uploads image files using URLs provided by the API.
"use client";

// Import side effects from the react-dropzone-uploader/dist/styles.css package.
import "react-dropzone-uploader/dist/styles.css";
// Import the file upload widget.
import Dropzone from "react-dropzone-uploader";
// Import Axios for making HTTP requests.
import axios from "axios";
// Import { v4 as uuidv4 } from the uuid package.
import { v4 as uuidv4 } from 'uuid';
// Import { getS3SingedUrl } from the @/common/endpoints package.
import { getS3SingedUrl } from "@/common/endpoints";

// Define the DropzoneUploader React component with incoming props { handleCallback }. It returns the interface rendered by its caller.
const DropzoneUploader = ({ handleCallback }) => {
  // getUploadParams requests the signed URL and supplies the raw file for PUT.
  const getUploadParams = async ({ file, meta: { name, type } }) => {
    // Request a temporary upload URL using a unique filename and the extension taken from the file MIME type.
    const { data } = await axios.get(
      `${getS3SingedUrl}?fileName=${uuidv4()}&extension=${
        type.split("/")[1]
      }`
    );
    // Read the signed upload address and the permanent image address from the API response.
    const { uploadUrl, fileUrl } = data?.result;

    // Configure Dropzone to PUT the raw file to the signed URL and store the permanent address in its file metadata.
    return { method: "PUT" as const, body: file, meta: { fileUrl }, url: uploadUrl };
  };

  // Handle upload status changes. The callback receives the current file metadata and upload status.
  const handleOnChage = (file, status) => {
    // Disabled extraction of metadata for all uploaded files. The active callback handles the individual uploaded URL.
    // const uploadedFiles = files.map(f => f.meta)
    // handleCallback(uploadedFiles)
    // The status callback passes the resulting file URL to the parent when done.
    if (status === "done") {
        // Send the permanent URL to the parent so it can include the image in the product form.
        handleCallback(file?.meta?.fileUrl)
    }
  };

  // Render Dropzone, connect the signing and status callbacks, accept image MIME types and limit the selection to ten files.
  return (
    <Dropzone
      getUploadParams={getUploadParams}
      onChangeStatus={handleOnChage}
      maxFiles={10}
      accept="image/*"
    />
  );
};

// Export DropzoneUploader as the default value of this module.
export default DropzoneUploader;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - MISSING TOKEN
// ------------------------------------------------------------
// The signing GET request provides no Firebase ID token, although products.js
// requires authentication. Unless another interceptor supplies it, signing
// fails with HTTP 401.
//
// ISSUE 2 - UPLOAD ERRORS
// ------------------------------------------------------------
// The response is assumed to contain both URLs and only done status is
// handled. Display actionable failure feedback.
//
// ISSUE 3 - FILE SIZE
// ------------------------------------------------------------
// Ten images are allowed but no maximum file size is provided. Server
// restrictions are also needed.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
