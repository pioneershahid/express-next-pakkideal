"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api } from "@/lib/client-api";
import type { Order, Paginated, Product } from "@/lib/types";

/** Fetch private orders whenever the page changes and abort obsolete requests. Render the API?s confirmed status, price and pagination metadata. */
export default function OrderBoard() {
  const [page, setPage] = useState(1); const [orders, setOrders] = useState<Paginated<Order> | null>(null); const [error, setError] = useState<string | null>(null);
  useEffect(() => { const controller = new AbortController(); setOrders(null); setError(null); api<Paginated<Order>>(`/api/orders?page=${page}&limit=20`, { signal: controller.signal }).then(setOrders).catch((e) => { if (!controller.signal.aborted) setError(e.message); }); return () => controller.abort(); }, [page]);
  return <section><div className="feature-toolbar"><h2>My orders</h2><Link className="market-action" href="/orders/new">Create order</Link></div>
    {error && <p className="error" role="alert">{error}</p>}{!orders && !error && <p>Loading orders...</p>}
    {orders && (orders.data.length === 0 ? <p className="market-empty">No orders on this page.</p> : <div className="feature-grid">{orders.data.map((order) => <article className="feature-card" key={order.id}><h2>{order.status}</h2><p>{order.quantity} item(s) · {order.totalPrice.toLocaleString()} minor units</p><p>{new Date(order.createdAt).toLocaleDateString()}</p><Link className="market-text-link" href={`/orders/${encodeURIComponent(order.id)}`}>Order details</Link></article>)}</div>)}
    {orders && <div className="feature-pagination"><button disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</button><span>Page {page} · {orders.total} orders</span><button disabled={page * orders.limit >= orders.total} onClick={() => setPage(page + 1)}>Next</button></div>}
  </section>;
}

/** Load owned products for selection and keep quantity, request errors and an idempotency key in component state/ref. The server calculates the order price. */
export function OrderForm() {
  const router = useRouter(); const idempotencyKey = useRef<string | null>(null);
  const [products, setProducts] = useState<Product[] | null>(null); const [productId, setProductId] = useState(""); const [quantity, setQuantity] = useState("1");
  const [busy, setBusy] = useState(false); const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    /** Fetch successive product pages until all available records are collected, using one abort signal for the whole loop. */
    async function loadProducts() {
      const all: Product[] = []; let page = 1; let result: Paginated<Product>;
      do { result = await api<Paginated<Product>>(`/api/products?page=${page}&limit=100`, { signal: controller.signal }); all.push(...result.data); page++; } while (result.data.length && all.length < result.total);
      setProducts(all);
    }
    loadProducts().catch((e) => { if (!controller.signal.aborted) setError(e.message); }); return () => controller.abort();
  }, []);
  /** Validate the selected product and integer quantity, reuse an idempotency key for retries, submit only product ID and quantity, and navigate to the confirmed order. */
  async function submit(event: FormEvent) {
    event.preventDefault(); setError(null);
    const count = Number(quantity); if (!productId || !Number.isSafeInteger(count) || count < 1) { setError("Select a product and a positive whole-number quantity."); return; }
    setBusy(true); idempotencyKey.current ??= crypto.randomUUID();
    try { const order = await api<Order>("/api/orders", { method: "POST", headers: { "Idempotency-Key": idempotencyKey.current }, body: JSON.stringify({ productId, quantity: count }) }); router.push(`/orders/${encodeURIComponent(order.id)}`); }
    catch (e) { setError(e instanceof Error ? e.message : "Unable to create order"); } finally { setBusy(false); }
  }
  return <section>{error && <p role="alert" className="error">{error}</p>}{!products && !error && <p>Loading products...</p>}{products?.length === 0 && <p>Create a product before creating an order. <Link href="/products/new">Create product</Link></p>}{products && products.length > 0 && <form className="feature-form" onSubmit={submit}><label>Product<select required value={productId} onChange={(e) => { setProductId(e.target.value); idempotencyKey.current = null; }} disabled={busy}><option value="">Select a product</option>{products.map((product) => <option key={product.id} value={product.id}>{product.name} ({product.price} minor units)</option>)}</select></label><label>Quantity<input type="number" min="1" step="1" required value={quantity} onChange={(e) => { setQuantity(e.target.value); idempotencyKey.current = null; }} disabled={busy} /></label><p>The server calculates the price and creates a pending order.</p><button disabled={busy}>Create order</button></form>}</section>;
}

/** Load an order using its encoded ID and render the stored price snapshot and status. Only pending orders display the cancel action. */
export function OrderDetail({ id }: { id: string }) {
  const [order, setOrder] = useState<Order | null>(null); const [error, setError] = useState<string | null>(null); const [busy, setBusy] = useState(false);
  useEffect(() => { const controller = new AbortController(); api<Order>(`/api/orders/${encodeURIComponent(id)}`, { signal: controller.signal }).then(setOrder).catch((e) => { if (!controller.signal.aborted) setError(e.message); }); return () => controller.abort(); }, [id]);
  /** Ask for confirmation, POST the cancellation request, and replace the displayed order with the server-confirmed result. Always clear the busy flag. */
  async function cancel() { if (!window.confirm("Cancel this order?")) return; setBusy(true); setError(null); try { setOrder(await api<Order>(`/api/orders/${encodeURIComponent(id)}/cancel`, { method: "POST" })); } catch (e) { setError(e instanceof Error ? e.message : "Unable to cancel order"); } finally { setBusy(false); } }
  return <section><Link className="market-text-link" href="/orders">Back to orders</Link>{error && <p className="error" role="alert">{error}</p>}{!order && !error && <p>Loading order...</p>}{order && <article className="feature-card"><h2>{order.status}</h2><p>Order ID: {order.id}</p><p>Product ID: {order.productId}</p><p>Quantity: {order.quantity}</p><p>Unit price: {order.unitPrice.toLocaleString()} minor units</p><p>Total: {order.totalPrice.toLocaleString()} minor units</p>{order.status === "pending" && <button className="danger" disabled={busy} onClick={cancel}>Cancel order</button>}</article>}</section>;
}

/**
 * OrderBoard / OrderForm / OrderDetail - List, create, view and cancel orders.
 *
 * Board uses page state; form selects product and quantity; detail takes id.
 * Security: backend checks ownership, calculates price and enforces idempotency.
 * /orders -> OrderBoard -> GET /api/orders
 * /orders/new -> OrderForm -> GET /api/products, POST /api/orders
 * /orders/[id] -> OrderDetail -> GET /api/orders/[id]
 *   `-- POST /api/orders/[id]/cancel
 */
