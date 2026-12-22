"use client";
import { useState, type FormEvent } from "react";
import { api } from "@/lib/client-api";
import Link from "next/link";
/** Drive Cognito's two-step recovery flow using a code delivered to the verified email. */
export default function ResetPassword() { const [email,setEmail] = useState(""); const [code,setCode] = useState(""); const [password,setPassword] = useState(""); const [step,setStep] = useState(0); const [message,setMessage] = useState(""); const [busy,setBusy] = useState(false);
  async function submit(event: FormEvent) { event.preventDefault(); setBusy(true); try { const result = await api<{message:string}>("/api/auth/reset", { method: "POST", body: JSON.stringify(step === 0 ? { email } : { email, code, password }) }); setMessage(result.message); setStep(step + 1); } catch(e) { setMessage(e instanceof Error ? e.message : "Unable to reset password"); } finally { setBusy(false); } }
  return <section>{message && <p role="status">{message}</p>}{step < 2 && <form className="feature-form" onSubmit={submit}><label>Email<input type="email" value={email} onChange={e => setEmail(e.target.value)} required disabled={step > 0} /></label>{step === 1 && <><label>Verification code<input required value={code} onChange={e => setCode(e.target.value)} /></label><label>New password<input required type="password" minLength={8} value={password} onChange={e => setPassword(e.target.value)} /></label></>}<button disabled={busy}>{step === 0 ? "Send recovery code" : "Reset password"}</button></form>}<Link href="/profile">Back to account</Link></section>; }

/**
 * ResetPassword - Request recovery code and submit a new password.
 *
 * No props; step, email, code and password control the recovery form.
 * Security: backend verifies recovery code and validates password.
 * /profile/security -> FeaturePage -> ResetPassword
 *   |-- POST /api/auth/reset (email or email, code, password)
 *   `-- link -> /profile
 */
