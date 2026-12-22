"use client";

import { useState, type FormEvent } from "react";
import { api } from "@/lib/client-api";
import type { SignedUpload, SignedDownload } from "@/lib/types";

const allowedTypes = ["image/png", "image/jpeg", "image/webp", "image/gif", "application/pdf"];

/** Keep the file selection, upload result and download URL in React state. Request permission through Next.js before transferring bytes to the signed storage destination. */
export default function UploadPicker() {
  const [file, setFile] = useState<File | null>(null);
  const [key, setKey] = useState("");
  const [download, setDownload] = useState<SignedDownload | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  /** Prevent form navigation, request a signed upload URL using the selected file metadata, then send the file bytes with PUT. Update the displayed key only after a successful transfer. */
  async function upload(event: FormEvent) {
    event.preventDefault(); setError(null); setMessage(null); setDownload(null);
    if (!file || !allowedTypes.includes(file.type) || file.size < 1 || file.size > 10 * 1024 * 1024) { setError("Select a supported file between 1 byte and 10 MiB."); return; }
    setBusy(true);
    try {
      const signed = await api<SignedUpload>("/api/files/signed-url", { method: "POST", body: JSON.stringify({ contentType: file.type, size: file.size }) });
      const response = await fetch(signed.uploadUrl, { method: signed.method, headers: signed.headers, body: file });
      if (!response.ok) throw new Error(`Storage upload failed (${response.status})`);
      setKey(signed.key); setMessage("File uploaded successfully. Retain the object key to download it later.");
    } catch (e) { setError(e instanceof Error ? e.message : "Unable to upload file"); } finally { setBusy(false); }
  }
  /** Ask the protected API for a signed download URL for the entered object key and surface errors through component state. */
  async function signDownload(event: FormEvent) {
    event.preventDefault(); setError(null); setDownload(null); setBusy(true);
    try { setDownload(await api<SignedDownload>(`/api/files/download-url?key=${encodeURIComponent(key.trim())}`)); }
    catch (e) { setError(e instanceof Error ? e.message : "Unable to sign download"); } finally { setBusy(false); }
  }
  return <section>
    {error && <p className="error" role="alert">{error}</p>}{message && <p role="status">{message}</p>}
    <form className="feature-form" onSubmit={upload}><label>Choose file<input type="file" accept={allowedTypes.join(",")} onChange={(e) => setFile(e.target.files?.[0] ?? null)} required /></label><button disabled={busy || !file}>Upload file</button></form>
    <h2>Download an owned file</h2><form className="feature-form" onSubmit={signDownload}><label>Object key<input value={key} onChange={(e) => { setKey(e.target.value); setDownload(null); }} required /></label><button disabled={busy || !key.trim()}>Generate download link</button></form>
    {download && <p><a className="market-text-link" href={download.downloadUrl} target="_blank" rel="noreferrer">Open file (expires in {download.expiresIn} seconds)</a></p>}
  </section>;
}

/**
 * UploadPicker - Upload a file and request a temporary download link.
 *
 * No props; stores selected file, object key and transfer feedback.
 * Security: backend validates file type/size and authorizes object keys.
 * /files -> PrivateFeature -> UploadPicker
 *   |-- POST /api/files/signed-url -> upload to signed URL
 *   `-- GET /api/files/download-url?key=... -> temporary download
 */
