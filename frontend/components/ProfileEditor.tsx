"use client";
import { useState,useEffect,type FormEvent } from "react";
import { Camera, Shield, UserRound } from "lucide-react";
import type { SignedUpload, SignedDownload } from "@/lib/types";
import { api } from "@/lib/client-api";
type Profile={displayName:string;location:string;contact:string;photoKey:string};
/** Read private profile and block records, then edit the existing profile fields through the same-origin API. */
export default function ProfileEditor(){
  const [profile,setProfile]=useState<Profile>({displayName:"",location:"",contact:"",photoKey:""});const [photo,setPhoto]=useState<File|null>(null);const [preview,setPreview]=useState("");const [savedPreview,setSavedPreview]=useState("");const [message,setMessage]=useState("");const [busy,setBusy]=useState(true);const [blocks,setBlocks]=useState<{peerId:string}[]>([]);
  useEffect(()=>{const controller=new AbortController();Promise.all([api<Profile>("/api/market-profile",{signal:controller.signal}),api<{data:{peerId:string}[]}>("/api/blocks",{signal:controller.signal})]).then(([value,blocked])=>{if(!controller.signal.aborted){setProfile(value);setBlocks(blocked.data);}}).catch(e=>{if(!controller.signal.aborted)setMessage(e.message);}).finally(()=>{if(!controller.signal.aborted)setBusy(false);});return()=>controller.abort();},[]);
  /** Generate a browser-local photo preview and release its object URL when the selection changes. */
  useEffect(()=>{if(!photo){setPreview("");return;}const url=URL.createObjectURL(photo);setPreview(url);return()=>URL.revokeObjectURL(url);},[photo]);
  /** Load the saved private photo via a short-lived authorized download link and release its object URL on cleanup. */
  useEffect(()=>{if(!profile.photoKey){setSavedPreview("");return;}const controller=new AbortController();let objectUrl="";setSavedPreview("");async function load(){try{const signed=await api<SignedDownload>("/api/files/download-url?key="+encodeURIComponent(profile.photoKey),{signal:controller.signal});const response=await fetch(signed.downloadUrl,{signal:controller.signal});if(!response.ok)throw new Error("Unable to load photo");const blob=await response.blob();if(!controller.signal.aborted){objectUrl=URL.createObjectURL(blob);setSavedPreview(objectUrl);}}catch{/* Keep avatar placeholder when storage unavailable. */}}void load();return()=>{controller.abort();if(objectUrl)URL.revokeObjectURL(objectUrl);};},[profile.photoKey]);
  /** Upload a selected profile image first, then save the returned object key with the other profile fields. */
  async function save(e:FormEvent){e.preventDefault();setBusy(true);setMessage("");try{let photoKey=profile.photoKey;if(photo){if(!["image/jpeg","image/png","image/webp","image/gif"].includes(photo.type)||photo.size<1||photo.size>10*1024*1024)throw new Error("Choose a supported image up to 10 MiB");const signed=await api<SignedUpload>("/api/files/signed-url",{method:"POST",body:JSON.stringify({contentType:photo.type,size:photo.size})});const result=await fetch(signed.uploadUrl,{method:signed.method,headers:signed.headers,body:photo});if(!result.ok)throw new Error("Photo upload failed");photoKey=signed.key;setProfile(old=>({...old,photoKey}));setPhoto(null);}setProfile(await api<Profile>("/api/market-profile",{method:"PATCH",body:JSON.stringify({...profile,photoKey})}));setMessage("Profile saved");}catch(e){setMessage(e instanceof Error?e.message:"Unable to save");}finally{setBusy(false);}}
  /** Remove the verified account's block relationship through its protected API. */
  async function unblock(peerId:string){try{await api("/api/blocks/"+encodeURIComponent(peerId),{method:"DELETE"});setBlocks(old=>old.filter(item=>item.peerId!==peerId));}catch(e){setMessage(e instanceof Error?e.message:"Unable to unblock");}}
  return <section><div className="section-heading"><div><h2>Profile settings</h2><p>Update how you appear to buyers and sellers.</p></div></div>{message&&<p role="status" className="success-message">{message}</p>}<form className="feature-form" onSubmit={save}><div className="profile-photo"><span className="profile-avatar">{preview||savedPreview?<img src={preview||savedPreview} alt="Profile photo"/>:<UserRound size={36}/>}</span><div><label className="photo-upload"><Camera size={17}/> Choose photo<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={e=>setPhoto(e.target.files?.[0]??null)} disabled={busy}/></label>{profile.photoKey&&<button type="button" className="ghost" onClick={()=>{setProfile(old=>({...old,photoKey:""}));setPhoto(null);}}>Remove saved photo</button>}<p className="muted text-xs">{profile.photoKey?"A public photo is saved.":"Use a clear image up to 10 MiB."}</p></div></div><label>Display name<input required maxLength={80} value={profile.displayName} onChange={e=>setProfile(old=>({...old,displayName:e.target.value}))}/></label><div className="grid sm:grid-cols-2 gap-4"><label>Location<input maxLength={100} value={profile.location} onChange={e=>setProfile(old=>({...old,location:e.target.value}))}/></label><label>Contact details (private)<input maxLength={254} value={profile.contact} onChange={e=>setProfile(old=>({...old,contact:e.target.value}))}/></label></div><button disabled={busy}>{busy?"Working...":"Save profile"}</button></form><div className="blocked-section"><h3 className="flex items-center gap-2"><Shield size={18}/> Blocked accounts</h3>{blocks.length?blocks.map(item=><div className="activity-row" key={item.peerId}><span className="break-all text-sm">{item.peerId}</span><button className="secondary-button" onClick={()=>unblock(item.peerId)}>Unblock</button></div>):<p className="muted text-sm">You have not blocked any accounts.</p>}</div></section>;
}

/**
 * ProfileEditor - Edit marketplace profile, photo and blocked accounts.
 *
 * No props; loads profile and blocks, uploads photo and saves changes.
 * Security: backend scopes profile, file URLs and blocks to verified account.
 * /profile -> ProfileEditor
 *   |-- GET/PATCH /api/market-profile
 *   |-- GET /api/blocks; DELETE /api/blocks/[peerId]
 *   `-- /api/files/signed-url, /api/files/download-url -> storage
 */
