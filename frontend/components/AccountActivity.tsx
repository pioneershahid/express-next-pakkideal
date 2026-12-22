"use client";
import { useState,useEffect } from "react";
import { api } from "@/lib/client-api";
import Link from "next/link";
import { Package, CheckCircle2, Hourglass, Handshake, Wallet, ArrowRight } from "lucide-react";
type Summary={listings:number;available:number;reserved:number;sold:number;pendingOffers:number;completedDeals:number;completedValue:number};
type Activity={id:string;name:string;status:string;updatedAt:string};
/** Poll persisted marketplace activity with a single abort signal and clear the timer on unmount. */
export default function AccountActivity(){
  const [summary,setSummary]=useState<Summary|null>(null);const [activity,setActivity]=useState<Activity[]>([]);const [error,setError]=useState("");
  useEffect(()=>{const controller=new AbortController();async function refresh(){try{const [dashboard,feed]=await Promise.all([api<Summary>("/api/dashboard",{signal:controller.signal}),api<{data:Activity[]}>("/api/notifications",{signal:controller.signal})]);if(!controller.signal.aborted){setSummary(dashboard);setActivity(feed.data);setError("");}}catch(e){if(!controller.signal.aborted)setError(e instanceof Error?e.message:"Unable to load activity");}}void refresh();const timer=setInterval(refresh,10000);return()=>{controller.abort();clearInterval(timer);};},[]);
  const metrics = summary ? [{label:"Available listings",value:summary.available,icon:Package},{label:"Reserved",value:summary.reserved,icon:Hourglass},{label:"Sold",value:summary.sold,icon:CheckCircle2},{label:"Pending offers",value:summary.pendingOffers,icon:Handshake},{label:"Completed deals",value:summary.completedDeals,icon:CheckCircle2},{label:"Agreed deal value",value:new Intl.NumberFormat("en-IE",{style:"currency",currency:"EUR"}).format(summary.completedValue/100),icon:Wallet}] : [];
  return <section className="account-activity"><div className="section-heading"><h2>Seller overview</h2><Link className="market-text-link" href="/profile/manage-listings">My listings <ArrowRight size={17}/></Link></div>{error&&<p className="error">{error}</p>}{!summary&&!error&&<p className="muted">Loading your dashboard...</p>}{summary&&<div className="metric-grid">{metrics.map(({label,value,icon:Icon})=><article className="metric-card" key={label}><span className="metric-icon"><Icon size={20}/></span><span>{label}</span><strong>{value}</strong></article>)}</div>}<div className="feature-card activity-panel"><div className="section-heading"><h2>Recent offer activity</h2><Link href="/offers" className="market-text-link">All offers <ArrowRight size={17}/></Link></div>{activity.length?activity.slice(0,8).map(item=><Link href="/offers" className="activity-row" key={item.id}><div><strong>{item.name}</strong><p>{new Date(item.updatedAt).toLocaleString("en-IE")}</p></div><span className={"status-pill "+item.status}>{item.status}</span></Link>):<p className="muted">Offer updates will appear here when you start negotiating.</p>}</div></section>;
}

/**
 * AccountActivity - Seller dashboard metrics and recent offer activity.
 *
 * No props; polls every 10 seconds and cleans up on unmount.
 * Security: backend scopes dashboard and notifications to the account.
 * /profile -> AccountActivity
 *   |-- GET /api/dashboard, /api/notifications
 *   `-- links -> /profile/manage-listings, /offers
 */
