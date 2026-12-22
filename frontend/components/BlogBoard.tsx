"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Blog, Paginated } from "@/lib/types";
import { api } from "@/lib/client-api";

/** Initialize controlled title and content fields from an optional existing blog. Use the same form for creating and editing, and display network errors and progress. */
export function BlogForm({ blog }: { blog?: Blog }) {
  const router = useRouter();
  const [title, setTitle] = useState(blog?.title ?? ""); const [content, setContent] = useState(blog?.content ?? "");
  const [category, setCategory] = useState(blog?.category ?? ""); const [summary, setSummary] = useState(blog?.summary ?? "");
  const [busy, setBusy] = useState(false); const [error, setError] = useState<string | null>(null); const [message, setMessage] = useState<string | null>(null);
  /** Prevent the form submission, choose POST or PATCH depending on whether an existing record was supplied, send validated form fields and handle the result or error. */
  async function save(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError(null); setMessage(null);
    try { const saved = await api<Blog>(blog ? `/api/blogs/${encodeURIComponent(blog.id)}` : "/api/blogs", { method: blog ? "PATCH" : "POST", body: JSON.stringify({ title, content, category, summary }) }); if (blog) setMessage("Blog updated."); else router.push(`/blogs/${encodeURIComponent(saved.id)}`); }
    catch (e) { setError(e instanceof Error ? e.message : "Unable to save blog"); } finally { setBusy(false); }
  }
  /** Confirm deletion, request DELETE using the encoded resource ID and navigate back to the list after success. */
  async function remove() {
    if (!blog || !window.confirm("Delete this blog?")) return;
    setBusy(true); setError(null); setMessage(null);
    try { await api<void>(`/api/blogs/${encodeURIComponent(blog.id)}`, { method: "DELETE" }); router.push("/blogs"); }
    catch (e) { setError(e instanceof Error ? e.message : "Unable to delete blog"); } finally { setBusy(false); }
  }
  return <form className="feature-form" onSubmit={save}>
    {error && <p className="error" role="alert">{error}</p>}{message && <p role="status">{message}</p>}
    <label>Title<input value={title} onChange={(e) => setTitle(e.target.value)} required maxLength={200} /></label><label>Category<input value={category} onChange={(e) => setCategory(e.target.value)} maxLength={100} /></label><label>Summary<textarea value={summary} onChange={(e) => setSummary(e.target.value)} maxLength={1000} /></label><label>Content<textarea value={content} onChange={(e) => setContent(e.target.value)} required maxLength={50000} /></label>
    <div className="feature-actions"><button disabled={busy}>{blog ? "Save changes" : "Create blog"}</button>{blog && <button type="button" className="danger" disabled={busy} onClick={remove}>Delete blog</button>}</div>
  </form>;
}

/** Request the current page of private blogs and show search, paging and links to blog detail or creation. */
export default function BlogBoard() {
  const [page, setPage] = useState(1); const [q, setQ] = useState(""); const [category, setCategory] = useState(""); const [sortDate, setSortDate] = useState("desc");
  const [result, setResult] = useState<Paginated<Blog> | null>(null); const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const controller = new AbortController(); setResult(null); setError(null);
    const query = new URLSearchParams({ page: String(page), limit: "20", q, category, sortDate }); if (!category) query.delete("category");
    api<Paginated<Blog>>(`/api/blogs?${query}`, { signal: controller.signal }).then(setResult).catch((e) => { if (!controller.signal.aborted) setError(e.message); });
    return () => controller.abort();
  }, [page, q, category, sortDate]);
  return <section><div className="feature-toolbar"><h2>My blogs</h2><Link className="market-action" href="/blogs/new">Write a blog</Link></div>
    <div className="feature-toolbar"><input aria-label="Search blogs" placeholder="Search blogs" value={q} onChange={(e) => { setPage(1); setQ(e.target.value); }} /><input aria-label="Filter category" placeholder="Category" value={category} onChange={(e) => { setPage(1); setCategory(e.target.value); }} /><select aria-label="Sort date" value={sortDate} onChange={(e) => { setPage(1); setSortDate(e.target.value); }}><option value="desc">Newest first</option><option value="asc">Oldest first</option></select></div>
    {error && <p className="error" role="alert">{error}</p>}{!result && !error && <p>Loading blogs...</p>}
    {result && (result.data.length === 0 ? <p className="market-empty">No matching blogs.</p> : <div className="feature-grid">{result.data.map((blog) => <article className="feature-card" key={blog.id}><h2>{blog.title}</h2><p>{blog.category}</p><p>{blog.summary}</p><Link className="market-text-link" href={`/blogs/${encodeURIComponent(blog.id)}`}>Read and edit</Link></article>)}</div>)}
    {result && <div className="feature-pagination"><button disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</button><span>Page {page} · {result.total} blogs</span><button disabled={page * result.limit >= result.total} onClick={() => setPage(page + 1)}>Next</button></div>}
  </section>;
}

/** Fetch the selected blog by encoded ID; pass the returned record to the edit form after loading completes. */
export function BlogDetail({ id }: { id: string }) {
  const [blog, setBlog] = useState<Blog | null>(null); const [error, setError] = useState<string | null>(null);
  useEffect(() => { const controller = new AbortController(); api<Blog>(`/api/blogs/${encodeURIComponent(id)}`, { signal: controller.signal }).then(setBlog).catch((e) => { if (!controller.signal.aborted) setError(e.message); }); return () => controller.abort(); }, [id]);
  return <section><Link className="market-text-link" href="/blogs">Back to blogs</Link>{error && <p className="error" role="alert">{error}</p>}{!blog && !error && <p>Loading blog...</p>}{blog && <BlogForm key={blog.id} blog={blog} />}</section>;
}

/**
 * BlogBoard / BlogForm / BlogDetail - Browse, create, edit and delete owned blogs.
 *
 * Board holds filters and page; detail takes id; form takes optional blog.
 * Security: backend validates content and ownership for changes.
 * /blogs -> BlogBoard -> GET /api/blogs
 * /blogs/new -> BlogForm -> POST /api/blogs
 * /blogs/[id] -> BlogDetail -> GET /api/blogs/[id]
 *   `-- BlogForm (blog) -> PATCH/DELETE /api/blogs/[id]
 */
