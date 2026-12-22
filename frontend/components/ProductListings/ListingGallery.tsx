"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight, ImageOff } from "lucide-react";
/** Keep the selected image index in local state and use the public image endpoint for every photo. */
export default function ListingGallery({ sellerId, id, name, count }: { sellerId:string; id:string; name:string; count:number }) {
  const [selected,setSelected] = useState(0);
  const src = (index:number) => "/api/catalogue/" + encodeURIComponent(sellerId) + "/" + encodeURIComponent(id) + "/images/" + index;
  return <section className="gallery" aria-label="Listing photos"><div className="gallery-main">{count > 0 ? <img src={src(selected)} alt={name + " photo " + (selected+1)}/> : <div className="photo-placeholder"><ImageOff size={48}/><span>No photos available</span></div>}{count>1&&<><button className="gallery-arrow left" aria-label="Previous photo" onClick={()=>setSelected(old=>(old+count-1)%count)}><ChevronLeft size={23}/></button><button className="gallery-arrow right" aria-label="Next photo" onClick={()=>setSelected(old=>(old+1)%count)}><ChevronRight size={23}/></button><span className="gallery-count">{selected+1} / {count}</span></>}</div>{count>1&&<div className="gallery-thumbs">{Array.from({length:count},(_,index)=><button type="button" className={index===selected?"selected":""} key={index} aria-label={"View photo " +(index+1)} aria-pressed={index===selected} onClick={()=>setSelected(index)}><img src={src(index)} alt=""/></button>)}</div>}</section>;
}

//Instead of receiving an entire Listing object, this component receives only the information it requires.
// This reduces coupling between the gallery and the broader Listing data structure.


/**
 * LISTING GALLERY — INTERACTIVE PHOTO NAVIGATION
 *
 * Purpose:
 * Display listing photographs and allow users to navigate
 * through them using arrows and thumbnail selection.
 *
 * PROGRAMMING CONCEPTS
 *
 * 1. Client Component (Next.js)
 *    Enable local state and interactive event handlers.
 *    Code: "use client";
 *
 * 2. Typed Props (TypeScript)
 *    Receive only the identifiers and image metadata required.
 *    Code:
 *      { sellerId: string; id: string;
 *        name: string; count: number }
 *
 * 3. Local State (React)
 *    Remember the currently selected photograph.
 *    Code:
 *      const [selected, setSelected] = useState(0);
 *
 * 4. Zero-Based Indexing (JavaScript)
 *    Represent the first photograph using index zero.
 *    Code: useState(0)
 *
 * 5. Arrow Functions and Implicit Return (JavaScript)
 *    Generate an image URL from its numeric index.
 *    Code:
 *      const src = (index: number) => "/api/catalogue/" + ...
 *
 * 6. Closures (JavaScript)
 *    Allow src() to access sellerId and id from its
 *    surrounding component scope.
 *    Code:
 *      const src = (index: number) =>
 *        ...encodeURIComponent(sellerId)...
 *
 * 7. Functional State Updates (React)
 *    Calculate the next selection using the previous value.
 *    Code: setSelected(old => ...)
 *
 * 8. Remainder Operator and Circular Indexing (JavaScript)
 *    Wrap forward navigation from the final image to zero.
 *    Code:
 *      setSelected(old => (old + 1) % count)
 *
 *    Wrap backward navigation from zero to the final image.
 *    Code:
 *      setSelected(old => (old + count - 1) % count)
 *
 *    Example with four images:
 *      (3 + 1) % 4 = 0
 *      (0 + 4 - 1) % 4 = 3
 *
 * 9. Dynamic Array Generation (JavaScript)
 *    Generate one thumbnail for each available photograph.
 *    Code:
 *      Array.from({ length: count }, (_, index) => ...)
 *
 * 10. Event Handling (React)
 *     Select a photograph directly from a thumbnail.
 *     Code: onClick={() => setSelected(index)}
 *
 * 11. Conditional Rendering (React)
 *     Display a placeholder when no photographs exist.
 *     Display navigation only when multiple images exist.
 *     Code:
 *       count > 0 ? ... : ...
 *       count > 1 && ...
 *
 * 12. Derived Display Values (React)
 *     Convert the internal index into a user-facing number.
 *     Code: {selected + 1} / {count}
 *
 * 13. Dynamic Accessibility State (Web)
 *     Identify the selected thumbnail.
 *     Code: aria-pressed={index === selected}
 *
 * Execution Flow:
 *    Receive listing identifiers and image count
 *      -> Initialise selected index to zero
 *      -> Construct image URL
 *      -> Render selected photograph
 *      -> User clicks arrow or thumbnail
 *      -> Update selected index
 *      -> React renders the newly selected photograph
 *
 * Maintenance:
 * Ensure selected remains within the valid image range
 * if count changes while the component remains mounted.
 */
