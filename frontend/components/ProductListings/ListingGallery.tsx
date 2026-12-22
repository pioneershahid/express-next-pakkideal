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
 * ListingGallery - Interactive listing photos with arrows and thumbnails.
 *
 * Props: sellerId, id, name, count; selected index starts at zero.
 * Security: backend must check public image visibility.
 * /listings/[sellerId]/[id] -> ListingGallery (photo metadata)
 *   `-- image GET /api/catalogue/[sellerId]/[id]/images/[index]
 */
