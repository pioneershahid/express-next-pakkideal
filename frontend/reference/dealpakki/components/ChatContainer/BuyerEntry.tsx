// Purpose. Displays one row in the chat list.
import React from "react";

// Props carry the buyer and message data.
const BuyerEntry = (props) => {
  // Extract image, name, product, lastTime, lastMessage, unreads from props for use as local variables.
  const { image, name, product, lastTime, lastMessage, unreads } = props;

  // The JSX lays out the avatar and text preview.
  return (
    <div className="p-4 border-b-2 border-r-2 border-gray-300 flex items-center max-w-[280px] max-h-[90px] relative">
      <div className="mt-4 ">
        {/* Display the image from {"userProfilePic.png"} with alternative text. */}
        <img
          src={"userProfilePic.png"}
          alt={name}
          className="w-20 mb-16 rounded-full"
        />
      </div>
      <div className="flex flex-col">
        <div className="text-base font-semibold max-w-[165px] truncate">
          {name}
        </div>
        <div className="text-sm max-w-[265px] truncate text-gray-600">
          {product}
        </div>
        <div className="text-sm text-gray-400">
          {lastMessage}
        </div>
      </div>
      <div className="absolute top-2 right-2 text-xs text-gray-400">
        {lastTime}
      </div>
      <div className="ml-4 text-center w-8 h-8 bg-blue-500 rounded-full text-white">
        {unreads}
      </div>
    </div>
  );
};

// Export BuyerEntry as the default value of this module.
export default BuyerEntry;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - IMAGE PROP IGNORED
// ------------------------------------------------------------
// The image prop is destructured but a fixed profile picture is displayed.
//
// ISSUE 2 - NO CONVERSATION SELECTION
// ------------------------------------------------------------
// The row exposes no click or selection callback to open the corresponding
// conversation.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
