import AccountActivity from "@/components/AccountActivity";
import ProfileEditor from "@/components/ProfileEditor";
import Link from "next/link";
import AuthWrapper from "@/components/LoginComponent/AuthWrapper";
import { getCurrentUser } from "@/lib/backend";
import { LayoutDashboard, Package, Heart, MessageCircle, Handshake, ShoppingBag, FileText, Folder, Shield, ListChecks, UserRound, Plus } from "lucide-react";
import type { User } from "@/lib/types";

export const dynamic = "force-dynamic";
const links = [
  { href:"#overview", label:"Overview", icon:LayoutDashboard }, {href:"#settings", label:"Profile settings", icon:UserRound},
  {href:"/profile/manage-listings",label:"My listings",icon:Package},{href:"/offers",label:"My offers",icon:Handshake},{href:"/chat",label:"Messages",icon:MessageCircle},{href:"/favourites",label:"Favourites",icon:Heart},{href:"/orders",label:"Orders",icon:ShoppingBag},{href:"/profile/security",label:"Security",icon:Shield},{href:"/files",label:"Files",icon:Folder},{href:"/blogs",label:"Blogs",icon:FileText},{href:"/tasks",label:"Task manager",icon:ListChecks}
];
/** Load verified identity on the server and mount dashboard data only for an authenticated account. */
export default async function ProfilePage() {
  let user: User|null=null; let error:string|null=null;
  try { user=await getCurrentUser(); } catch {error="Unable to load your profile. Please try again.";}
  return <main className="market-feature account-page"><div className="breadcrumb"><Link href="/">Home</Link><span>/</span><span>My account</span></div><div className="page-heading"><h1>{user?"Your marketplace":"Welcome to PakkiDeal"}</h1><p>{user?"Manage listings, deals and your account in one place.":"Sign in to save finds, contact sellers and manage your listings."}</p></div>{error&&<p className="error" role="alert">{error}</p>}
    <AuthWrapper userEmail={user?user.email||"Signed-in user":null}>
      {user&&<div className="account-layout"><aside className="account-sidebar"><div className="account-person"><span className="seller-avatar"><UserRound size={25}/></span><div className="min-w-0"><strong>My account</strong><p>{user.email||"Signed-in user"}</p></div></div><nav aria-label="Account navigation">{links.map(({href,label,icon:Icon})=><Link key={href} href={href}><Icon size={18}/>{label}</Link>)}</nav></aside><div className="account-content"><section id="overview" className="account-welcome"><div><h2>Make your next deal</h2><p>Keep track of your listings and buyer conversations.</p></div><Link href="/products/new" className="market-action"><Plus size={19}/> Place listing</Link></section><AccountActivity/><section id="settings" className="feature-card profile-panel"><ProfileEditor/><details className="mt-5 text-sm muted"><summary>Account identifier</summary><p className="break-all">{user.id}</p></details></section></div></div>}
    </AuthWrapper></main>;
}

/**
 * ProfilePage - Account landing page with authentication and seller settings.
 *
 * No props; resolves current user on server, shows account navigation and settings.
 * Security: verified session gates account content; APIs enforce ownership.
 * /profile -> getCurrentUser() -> AuthWrapper (userEmail)
 *   |-- AccountActivity -> dashboard and notifications APIs
 *   `-- ProfileEditor -> profile, blocks and file APIs
 */
