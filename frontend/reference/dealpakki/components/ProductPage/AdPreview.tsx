// Purpose. Runs the image carousel for a listing.
import { useState, useEffect } from 'react';

// State stores the slide index.
const AdPreview = ({ images = [] }) => {
  // React stores currentSlide across renders. setCurrentSlide updates the state and requests a render.
  const [currentSlide, setCurrentSlide] = useState(0);

  // The effect starts a timer and clears it when the image set changes or the component unmounts.
  useEffect(() => {
    // Only run this branch when !images || images.length === 0 evaluates to true.
    if (!images || images.length === 0) {
      // Navigation handlers adjust the index and JSX shows the selected media.
      return undefined;
    }

    // Set slideInterval to the result of setInterval(() => { setCurrentSlide((prevSlide) => (prevSlide + 1) % images.length); }, ...).
    const slideInterval = setInterval(() => {
      // Call setCurrentSlide to update current slide state.
      setCurrentSlide((prevSlide) => (prevSlide + 1) % images.length);
    }, 5000); // Adjust the interval as needed

    // Return a callable function to the caller.
    return () => {
      // Call clearInterval with the supplied arguments to perform this operation.
      clearInterval(slideInterval);
    };
  }, [images]);

  // Only run this branch when !images || images.length === 0 evaluates to true.
  if (!images || images.length === 0) {
    // Return the JSX tree that React renders for this component.
    return <p>No images available</p>;
  }

  // Define goToSlide, accepting slideIndex. The function runs when called.
  const goToSlide = (slideIndex) => {
    // Call setCurrentSlide to update current slide state.
    setCurrentSlide(slideIndex);
  };

  // Define goToPrevSlide, this function runs when invoked by the surrounding code.
  const goToPrevSlide = () => {
    // Set prevSlide to (currentSlide - 1 + images.length) % images.length.
    const prevSlide = (currentSlide - 1 + images.length) % images.length;
    // Call setCurrentSlide to update current slide state.
    setCurrentSlide(prevSlide);
  };

  // Define goToNextSlide, this function runs when invoked by the surrounding code.
  const goToNextSlide = () => {
    // Set nextSlide to (currentSlide + 1) % images.length.
    const nextSlide = (currentSlide + 1) % images.length;
    // Call setCurrentSlide to update current slide state.
    setCurrentSlide(nextSlide);
  };

  // Return the JSX tree that React renders for this component.
  return (
    <div className="relative md:w-full w-80" data-carousel="slide">
      <div className="relative h-56 md:h-96  overflow-hidden rounded-lg">
      {/* Render a repeated interface element for each item in the collection. */}
      {images.map((image, index) => (
          <div
            key={index}
            className={`${
              currentSlide === index ? 'block' : 'hidden'
            } duration-700 ease-in-out`}
            data-carousel-item
          >
            {/* Display the image from {image} with alternative text. */}
            <img
              src={image}
              className="absolute block w-full -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2"
              alt={`Slide ${index + 1}`}
            />
          </div>
        ))}
      </div>
      <div className="absolute z-30 flex space-x-3 -translate-x-1/2 bottom-5 left-1/2">
        {/* Render a repeated interface element for each item in the collection. */}
        {images.map((_, index) => (
          <button
            key={index}
            type="button"
            className={`w-3 h-3 rounded-full ${
              currentSlide === index ? 'bg-blue-500' : 'bg-gray-300'
            }`}
            aria-current={currentSlide === index ? 'true' : 'false'}
            aria-label={`Slide ${index + 1}`}
            data-carousel-slide-to={index}
            onClick={() => goToSlide(index)}
          ></button>
        ))}
      </div>
      {/* Render a clickable button connected to {goToPrevSlide} with type "button". It arranges children with flexbox, aligns items on the cross axis. */}
      <button
        type="button"
        className="absolute top-0 left-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none"
        data-carousel-prev
        onClick={goToPrevSlide}
      >
        {/* Previous button content */}
        <img src='/back.svg' alt="back" className="w-10 h-10" />
      </button>
      {/* Render a clickable button connected to {goToNextSlide} with type "button". It arranges children with flexbox, aligns items on the cross axis. */}
      <button
        type="button"
        className="absolute top-0 right-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none"
        data-carousel-next
        onClick={goToNextSlide}
      >
        {/* Next button content */}
        <img src="/frwd.svg" alt="next" className="w-10 h-10" />
      </button>
    </div>
  );
};

// Export AdPreview as the default value of this module.
export default AdPreview;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - SLIDE INDEX WHEN IMAGES CHANGE
// ------------------------------------------------------------
// currentSlide is not reset when a replacement image list shrinks, so the
// index can be outside the new list.
//
// ISSUE 2 - AUTOPLAY ACCESSIBILITY
// ------------------------------------------------------------
// The carousel advances every five seconds without a pause control. Provide an
// accessible way to stop automatic motion.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
