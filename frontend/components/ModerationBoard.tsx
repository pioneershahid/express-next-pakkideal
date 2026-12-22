"use client";
import { useEffect,useState } from "react";
import { api } from "@/lib/client-api";
type Report={id:string;reason:string;status:string;sellerId:string;productId:string;type?:string};
/** Display only reports returned by the role-protected backend and allow review status updates. */
export default function ModerationBoard(){const [reports,setReports]=useState<Report[]>([]);const [error,setError]=useState("");useEffect(()=>{const c=new AbortController();api<{data:Report[]}>("/api/admin/reports",{signal:c.signal}).then(result=>setReports(result.data)).catch(e=>{if(!c.signal.aborted)setError(e.message);});return()=>c.abort();},[]);async function change(report:Report,status:string){try{await api("/api/admin/reports/"+encodeURIComponent(report.id),{method:"PATCH",body:JSON.stringify({status})});setReports(old=>old.map(item=>item.id===report.id?{...item,status}:item));}catch(e){setError(e instanceof Error?e.message:"Unable to update report");}}return <section>{error&&<p className="error">{error}</p>}{reports.map(report=><article className="feature-card" key={report.id}><h2>{report.type??"Listing report"} ? {report.status}</h2><p>{report.reason}</p><p>Listing {report.productId}</p><button onClick={()=>change(report,"reviewed")}>Reviewed</button><button onClick={()=>change(report,"dismissed")}>Dismiss</button></article>)}</section>;}

/**
 * ModerationBoard - Review and dismiss moderation reports.
 *
 * No props; fetches reports and updates their status.
 * Security: backend must enforce moderator role on reads and changes.
 * /admin -> PrivateFeature -> ModerationBoard
 *   |-- GET /api/admin/reports
 *   `-- PATCH /api/admin/reports/[id]
 */
