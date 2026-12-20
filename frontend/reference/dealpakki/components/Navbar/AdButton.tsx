// Purpose. Opens the ad creation dialog from navigation.
"use client"

// Import React components and hooks for rendering and state.
import React, { useState } from 'react';
// Import AdModal from ../NavBar-Overlays/AdModal so this file can reuse that local module.
import AdModal from '../NavBar-Overlays/AdModal';
// Import AdIndex from ../NavBar-Overlays/AdIndex so this file can reuse that local module.
import AdIndex from '../NavBar-Overlays/AdIndex';

// Boolean state and open/close callbacks control the dialog.
const AdButton = () => {
  // React stores isModalOpen across renders. setIsModalOpen updates the state and requests a render.
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Define openModal, this function runs when invoked by the surrounding code.
  const openModal = () => {
    // Call setIsModalOpen to update is modal open state.
    setIsModalOpen(true);
  };

  // Define closeModal, this function runs when invoked by the surrounding code.
  const closeModal = () => {
    // Call setIsModalOpen to update is modal open state.
    setIsModalOpen(false);
  };

  // The render mounts AdIndex when the dialog is open.
  return (
    <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 h-10 px-2 rounded-[100px] bg-[#ffc019]">
      <div className="flex justify-start items-center flex-grow-0 flex-shrink-0 relative gap-2.5 px-2">
        {/* Render a clickable button connected to {openModal}. It arranges children with flexbox. */}
        <button
          onClick={openModal}
          className="flex-grow-0 flex-shrink-0 text-xs font-medium text-left uppercase text-[#191200] cursor-pointer focus:outline-none"
        >
          Place Ad
        </button>
      </div>
      {/* Render this section only when the condition before && is truthy. */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="bg-black opacity-50 absolute inset-0 backdrop-blur-sm"></div>
          {/* Render the reusable AdIndex component with closeModal props. */}
          <AdIndex closeModal={closeModal} />
        </div>
      )}
    </div>
  );
};

// Export AdButton as the default value of this module.
export default AdButton;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - NO AUTH GATE
// ------------------------------------------------------------
// The button opens AdIndex without checking sign-in, while product creation
// requires a verified token.
//
// ISSUE 2 - MODAL ACCESSIBILITY
// ------------------------------------------------------------
// Focus movement, return and Escape dismissal need to be handled by the ad
// modal flow.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
