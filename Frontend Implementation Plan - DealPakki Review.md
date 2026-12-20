# Frontend implementation plan — DealPakki reference

## 1. Goal and current baseline

This document revises Step 6 of the backend extension plan after reviewing `C:\Users\shahi\Documents\DealPakki\DealPakki-FrontEnd`. Build the frontend in the Express + Next.js Tasks repository and use the existing DealPakki source as a reference.

The target app uses Next.js 14 App Router, Express TypeScript, Cognito, DynamoDB, S3 and Socket.IO. DealPakki uses Next.js 13.4.12, React 18, Tailwind CSS, Redux, Firebase hooks and direct browser requests to its older backend. It has a rich marketplace UI, but several views contain sample data or assume API and identity fields that differ from your current backend. Keep the existing Next.js 14 app and working task UI as the starting point. Migrate selected components in small feature increments.

Current local application URLs are `http://localhost:4306` (Next.js) and `http://localhost:3000` (Express). The infrastructure uses the same container ports, with the ALB routing `/api/v1/*` to Express and the remaining browser routes to Next.js. The frontend server's `BACKEND_URL` is assigned by Terraform for ECS and by the local environment for local development.

### Backend readiness before starting frontend work

| Feature | Backend state | Available API |
|---|---|---|
| Tasks | Existing working CRUD | `/api/v1/tasks` and `/api/v1/tasks/:id` |
| Users | Cognito self-profile | `GET /api/v1/users/me` |
| Products | Private owner-scoped CRUD | `/api/v1/products`, `/api/v1/products/:id` |
| Blogs | Private author-scoped CRUD | `/api/v1/blogs`, `/api/v1/blogs/:id` |
| Orders | Owner-scoped product orders | `/api/v1/orders`, `/api/v1/orders/:id`, `POST /api/v1/orders/:id/cancel` |
| Files | Signed private upload and download URLs | `POST /api/v1/files/signed-url`, `GET /api/v1/files/download-url?key=...` |
| Chat | Persistent conversation list/history and authenticated WebSocket | `/api/v1/chat/conversations`, `/api/v1/chat/conversations/:peerId/messages`, Socket.IO path `/api/v1/chat/socket.io` |
| Payments | Type definitions only | Payment initiation and webhook contracts still need implementation |

File and chat backend implementations include Terraform definitions and local environment variables. Their offline test suite uses real request routing and local signing or sockets with mocked AWS dependencies. Actual bucket/table provisioning, credentials and service integration remain necessary for a complete live workflow.

## 2. What to reuse from DealPakki

| DealPakki source (relative to its frontend root) | Review | Migration decision |
|---|---|---|
| `app/layout.tsx`, `app/page.tsx`, `app/providers.tsx` | Global navbar, category bar, Redux provider and homepage composition with Hero, TopSearches, BrowseCategories and Products. | Reuse layout ideas and component hierarchy. Start with a simple Next.js server layout and add shared React state only where needed. Keep task route accessible. |
| `components/Navbar/*`, `components/HeroSection/*`, `components/Footer/*` | Navigation, search, location, ad button and marketplace presentation. | Port navigation and layout incrementally. Make links reflect implemented routes. |
| `components/ProductListings/index.tsx`, `ProductCard.tsx` | Fetches `/api/v1/products/all/5`, expects an array and fields such as `_id`, `title`, `s3_url`, `postedByUser`, `place` and fake rating values. | Convert to paginated responses and typed props. Use `id`, `name`, `userId`, `description`, `price`. Avoid fabricated ratings. |
| `app/product/[id]/page.tsx`, `components/ProductPage/index.tsx`, `productView.tsx`, `AdDetails.tsx`, `AdPreview.tsx`, `CommentSection.tsx` | Product detail page, listing media, seller panel and comments. Fetches old `/products/id/:id` endpoint. | Use `/products/[id]` and the new detail proxy; add only fields supported by the backend. Comments and seller profile details need additional contracts. |
| `components/CategoriesBar/CategoryIndex.tsx`, `components/BrowseCategories/*`, `components/Navbar/SearchBar.tsx` | Category selection and search fetch old public catalog paths. | Use UI composition after designing catalog access, category and search APIs. The current products API is owner-scoped. |
| `components/NavBar-Overlays/AdIndex.tsx`, `AdModal.tsx`, `AdImage.tsx`, `AdExchange.tsx`, `AdPosted.tsx` | Multi-step listing form. Posts legacy product fields, hardcoded seller/location and no verified token. | Reuse the multi-step form pattern. Initially submit name, description and integer price only. Add listing media, categories and exchange fields after expanding the backend. |
| `components/dropzone-uploader/index.tsx`, `common/endpoints.ts` | Direct signing GET, uploader and old endpoint constants. | Replace with same-origin signed-URL POST, direct S3 PUT and an owner-key download proxy. Store object keys. |
| `components/LoginComponent/LoginModal.tsx`, `context/auth/*`, `firebase/*`, `app/providers.tsx` | Firebase authentication, Redux user state and client-side identity. Root layout does not restore authenticated user state on reload. | Keep current Cognito authentication and HttpOnly cookie. Replace Redux identity reads with server verified profile data, or context populated from `/api/users/me`. |
| `app/profile/*`, `components/ProfilePage/Main.tsx`, `Listings.tsx`, `BidDetails.tsx`, `Password.tsx` | Profile, manage listings, bids and password UI. Main uses a legacy missing `/api/v1/user/signup` route and UID header. Some views are static. | Start with read-only profile and owner listings. Add profile PATCH, password change and bids only when respective backend features exist. |
| `app/chat/page.tsx`, `components/ChatContainer/ChatList.tsx`, `ChatWindow.tsx`, `BuyerEntry.tsx`, `ChatSearch.tsx`, `ChatterInfo.tsx` | Chat page renders ChatList only; list is sample data and ChatWindow is a placeholder. No built socket integration. | Implement real list, selected conversation, history, message input, Socket.IO lifecycle and reconnect. |
| `app/categories/[id]/page.tsx` | Category navigation. | Introduce after product categorization and filtering are supported. |
| `app/user-center/privacy/page.tsx`, `app/user-center/t&c/page.tsx` | Static informational routes. | Migrate only current, applicable user-facing content if required. |

DealPakki has no completed payment UI, Stripe dependency, live chat client or corresponding Next.js API proxy architecture in its package and source reviewed. Do not copy its `node_modules`, old configuration, Firebase service account, example credentials or old lockfile. Copy only actual components and assets that the current project needs, and review their dependencies/imports. The DealPakki tree was read only for this review.

## 3. Establish the frontend structure and shared contracts

Start with the existing `frontend/app/page.tsx`, `components/TaskBoard.tsx`, `components/AuthWrapper.tsx`, `components/AuthForm.tsx`, `lib/backend.ts`, `lib/types.ts` and `lib/cognito.ts`. They are the reference for correct Next.js server/client communication.

Suggested completed feature layout:

```text
frontend/
  app/
    layout.tsx
    page.tsx                 # storefront or feature navigation
    tasks/page.tsx           # move existing task UI here if home becomes storefront
    products/page.tsx
    products/[id]/page.tsx
    products/new/page.tsx
    profile/page.tsx
    profile/manage-listings/page.tsx
    blogs/page.tsx
    blogs/[id]/page.tsx
    orders/page.tsx
    orders/[id]/page.tsx
    chat/page.tsx
    api/
      auth/...               # existing Cognito endpoints
      tasks/...
      users/me/route.ts
      products/route.ts
      products/[id]/route.ts
      blogs/route.ts
      blogs/[id]/route.ts
      orders/route.ts
      orders/[id]/route.ts
      orders/[id]/cancel/route.ts
      files/signed-url/route.ts
      files/download-url/route.ts
      chat/conversations/route.ts
      chat/conversations/[peerId]/messages/route.ts
  components/
    Navbar.tsx
    ProductListings/
    ProductPage/
    ProfilePage/
    ChatContainer/
    UploadPicker.tsx
    BlogBoard.tsx
    OrderBoard.tsx
  lib/
    backend.ts               # server-only requests, existing
    cognito.ts               # existing
    types.ts                 # typed API responses
```

Use Tailwind only if you choose to migrate DealPakki's Tailwind classes extensively. Install Tailwind and configure Next.js 14-compatible tooling before copying those components, or convert selected styles to the existing global CSS approach. Do not replace the target package.json wholesale. Add `socket.io-client` to the frontend when implementing chat. The backend already declares the server library and a dev-only client for automated testing.

### API types

Create precise interfaces consistent with backend responses. Suggested shared definitions include:

```ts
export interface Paginated<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export interface Product {
  id: string;
  userId: string;
  name: string;
  description: string;
  price: number; // minor currency units
  createdAt: string;
}

export interface User {
  id: string;
  email?: string;
}

export interface Blog {
  id: string;
  authorId: string;
  title: string;
  content: string;
  category?: string;
  summary?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface Order {
  id: string;
  userId: string;
  productId: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  status: "pending" | "cancelled";
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  receiverId: string;
  message: string;
  timestamp: string;
}

export interface Conversation {
  peerId: string;
  lastMessage: ChatMessage;
}
```

Add types for signed URLs and chat history cursor responses as needed. Keep API types separate from visual display props. Price is integer minor units, so explicitly choose display currency and convert input/formatting accordingly. The existing model does not yet include a currency field.

## 4. Step 6A — Authentication and navigation

1. Keep the existing `/api/auth/signin`, `/signup`, `/confirm` and `/signout` routes and AuthForm. They call Cognito from Next.js and store the ID token in the HttpOnly `tasks_id_token` cookie.
2. Create `app/api/users/me/route.ts` with `GET` forwarding to `/api/v1/users/me` using the existing proxy helper. The backend verifies issuer, client audience, token type, subject and expiration. Use this verified response to initialize the navbar/profile on page load. Update the existing `/api/auth/me` implementation and server root page to use verified identity for authenticated UI rather than just decoding a JWT payload. Treat an invalid/expired response as signed out.
3. Extract a shared layout/navbar from the DealPakki UI. Add navigation to Products, Blogs, Orders, Chat, Profile and Tasks only as each feature becomes available. Do not use the old Firebase hooks, UID as Authorization, hardcoded seller IDs or client-side token extraction. The bearer token forwarding remains in `lib/backend.ts`.
4. Create `app/profile/page.tsx` using `backendFetch("/api/v1/users/me")` on the server and show email and ID. DealPakki's Main component has phone, address, name and image inputs that require a separate profile contract and storage. Profile user fields must be verified or linked to Cognito `sub`. Leave signup in Next.js. Do not store passwords in DynamoDB.
5. For browser writes use same-origin Next API requests. Verify request origin as appropriate, keep cookies HttpOnly and SameSite, and use the backend for authorization. Show login, loading, failure and empty states.

Acceptance checks: reload a signed-in tab, sign out, test expired/missing cookie and attempt another user's record. The backend must enforce ownership independently of navigation and UI.

## 5. Step 6B — Products and listing creation

### Connect the supported private product API first

1. Add `frontend/app/api/products/route.ts` with GET/POST using `proxy` and `req.nextUrl.search`, then `app/api/products/[id]/route.ts` with GET/PATCH/DELETE. Follow the existing `tasks` proxy patterns. For Next.js 14 use `params: { id: string }` and encode the path parameter.

```ts
import { NextRequest } from "next/server";
import { proxy } from "@/lib/backend";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  return proxy(`/api/v1/products${req.nextUrl.search}`);
}

export async function POST(req: NextRequest) {
  return proxy("/api/v1/products", { method: "POST", body: await req.text() });
}
```

2. Create the products page using `backendFetch("/api/v1/products?limit=20")` for initial data. Pass `Paginated<Product>` to a client listing component. The product list is private and owner-scoped, so use a heading such as My Listings. Add pagination and refresh after writes.
3. Port the ProductListings/ProductCard components with typed display props. Map values as follows.

| DealPakki legacy property/endpoint | Current API | Change |
|---|---|---|
| `_id` | `id` | React key and dynamic route parameter. |
| `title` | `name` | Display title and form field. |
| `postedByUser` | `userId` | Verified owner from API; do not submit owner. |
| `price` as string/number | `price` integer | Validate and convert to minor units. |
| `dateAdded` | `createdAt` ISO string | Format presentation date. |
| `s3_url` | No product media field yet | Use neutral placeholder initially; later persist verified object keys. |
| `mainCategory`, `subCategory`, `place`, `exchange`, `featured`, `bids`, `comments`, `searchMeta` | No current equivalents | Add only after implementing matching backend fields and rules. |
| `/products/all/5` | `/api/products?page=1&limit=5` | Read `response.data` instead of expecting a bare array. |
| `/products/id/:id` | `/api/products/:id` | Use encoded ID and handle 404. |
| `/products/search/...`, `/products/category/...` | No matching product API | Add query support/correct DynamoDB index design first. |

4. Create detail page and list/create/edit/delete flows. Reuse AdIndex's multi-step form design only when its required fields exist. The initial create request is `{ name, description, price }`. The owner ID, created timestamp and product ID come from Express. Implement loading, validation, HTTP status presentation, disabled save while pending and confirmation for delete.
5. Connect ProfilePage/Listings to the same API. A user can only list and manage their own products with the current table design.
6. Add a public marketplace phase separately. Define published/draft listing status, seller ID, product categories/location, currency and media keys. Add a catalog read API and appropriate DynamoDB access patterns for listing/category/search; use a distinct public read contract and protected seller writes. Update the old homepage Latest Products, CategoryIndex and SearchBar only after this is ready. Ensure public file access is authorized by listing visibility. Public marketplace browsing and buying other users' products are currently unavailable.

Acceptance checks: create, list, view, edit and delete a product; verify another user receives 404 for a private product ID; check pagination boundaries and invalid price; refresh the page.

## 6. Step 6C — File upload and media preview

The backend now signs S3 PUT URLs at `POST /api/v1/files/signed-url` with JSON `{ contentType, size }`. It returns `{ key, uploadUrl, method: "PUT", headers, expiresIn }`. Accepted types are PNG, JPEG, WebP, GIF and PDF, with a configured application limit of 10 MiB. URLs expire after five minutes. Downloads are private and owner-scoped through `GET /api/v1/files/download-url?key=...`.

1. Create Next.js `app/api/files/signed-url/route.ts` and `app/api/files/download-url/route.ts`, using the existing authenticated proxy. Keep these dynamic and URL-encode the key.
2. Port the DealPakki DropzoneUploader/AdImage pattern into `UploadPicker.tsx`. Keep selected File objects in component state, validate type/size, show preview, and request a signed URL through Next.js. Example client sequence:

```ts
const signedResponse = await fetch("/api/files/signed-url", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ contentType: file.type, size: file.size }),
});
if (!signedResponse.ok) throw new Error("Unable to sign upload");
const signed = await signedResponse.json();
const uploaded = await fetch(signed.uploadUrl, {
  method: "PUT",
  headers: signed.headers,
  body: file,
});
if (!uploaded.ok) throw new Error("Upload failed");
// Retain signed.key for the authenticated attachment workflow.
```

The browser sets Content-Length from the File/body. The signer binds type and length into the signature. Do not send the application bearer token to S3, or modify the signed URL. Use the private object key for metadata, then obtain a fresh download URL when displaying an authorized file. Backend signed URLs validate declared metadata; a production public marketplace should also verify uploaded contents, attach only verified owned objects and enforce a media retention policy. The existing products/blog models do not persist object attachment keys yet, so start with a standalone upload/download test page and add the attachment fields during a later product/blog backend extension.

3. Configure `UPLOADS_BUCKET`, `AWS_REGION` and optional `S3_ENDPOINT`. For host-run Floci use a browser-reachable S3 endpoint and the local `tasks-dev-uploads` bucket. Terraform provides the deployed bucket name and S3 permissions to Express, blocks public access, enables encryption and configures browser CORS. The AWS bucket policy enforces secure transport. S3 charges storage and request usage; consider a lifecycle policy when deciding retention.
4. Show progress/loading, retry expired signing URLs by requesting a new key, and show a success state only after the PUT succeeds. Do not store the expiring upload URL as a permanent product image address.
5. Add frontend upload tests with mocked `fetch`: successful signing and PUT, invalid file, expired URL, failed PUT, and owner-restricted downloads. Then perform an actual upload in Floci or an AWS test environment.

Official reference: [S3 presigned uploads](https://docs.aws.amazon.com/AmazonS3/latest/userguide/PresignedUrlUploadObject.html) and [AWS SDK v3 signing options](https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/Package/-aws-sdk-s3-request-presigner/).

## 7. Step 6D — Blogs

1. Add `app/api/blogs/route.ts` (GET, POST), `app/api/blogs/[id]/route.ts` (GET, PATCH, DELETE), and `app/blogs/page.tsx` plus a detail/edit page. Use `backendFetch` for first render and `proxy` for JSON CRUD.
2. Define `BlogBoard` or a list/editor split similar to TaskBoard. Submit title, content, optional summary and category. Use the authorId returned by Express for display. It comes from the authenticated user. Display text safely (React text nodes) and avoid rendering arbitrary HTML directly.
3. GET supports `q`, `category`, `sortDate`, `page`, `limit`. Use query string parameters and `Paginated<Blog>`. The API returns only the caller's blogs. A public blog needs publication rules and a public read API. DealPakki does not supply a complete blog UI; use the existing task/product component patterns.
4. Test creation, editor validation, searchable text/category, date sorting, pagination, missing ID and other-author access. Add image attachments only after an owned `imageKeys`/attachment contract exists.

## 8. Step 6E — Orders

1. Create Next.js routes `app/api/orders/route.ts` for GET/POST, `app/api/orders/[id]/route.ts` for GET and `app/api/orders/[id]/cancel/route.ts` for POST. Copy query/body forwarding from the task routes. The POST requires an `Idempotency-Key` header. The existing `proxy` accepts a `RequestInit`; pass this specific inbound header to the backend without forwarding arbitrary browser headers.

```ts
export async function POST(req: NextRequest) {
  const key = req.headers.get("Idempotency-Key");
  if (!key) return NextResponse.json({ message: "Idempotency-Key required" }, { status: 400 });
  return proxy("/api/v1/orders", {
    method: "POST",
    headers: { "Idempotency-Key": key },
    body: await req.text(),
  });
}
```

Import NextRequest, NextResponse and proxy from their existing modules. Generate a UUID for each new intended order using `crypto.randomUUID()` and retain it across retries. Submit `{ productId, quantity }`. Express determines unit price and total from the stored product, captures the price snapshot and returns status pending. Reusing the same key with the same product and quantity returns the existing order; a conflicting request returns 409. Never submit the browser's calculated total as authoritative.

2. Create `app/orders/page.tsx` and `OrderBoard.tsx`, then `app/orders/[id]/page.tsx`. Display the stored unit price, quantity, total and status. Reuse DealPakki's ProfilePage/Listing row layout for order history. DealPakki's static bids view is a different business feature; do not map bids to orders.
3. For pending orders, supply the cancel button using the cancellation endpoint. Refresh the order state after responses. The current backend allows orders for the caller's own products as a private development workflow; real buyer checkout requires public product listing access, seller separation and inventory/availability rules.
4. Until payments are implemented, display pending order state and omit payment-success UI. Do not equate creating an order with collecting payment.

Acceptance checks: valid order calculated from server price, repeated request same order, conflicting key produces 409, another user's order not found, cancel pending order and refresh persisted state.

## 9. Step 6F — Persistent chat and Socket.IO

### API contract and authentication

The backend now provides:

| Method or socket event | Endpoint or payload | Result |
|---|---|---|
| GET | `/api/v1/chat/conversations` | `{ data: [{ peerId, lastMessage }] }` |
| GET | `/api/v1/chat/conversations/:peerId/messages?limit=50&before=...` | `{ data: ChatMessage[], nextCursor: string or null }`, chronological within one page |
| Socket connection | `/api/v1/chat/socket.io`, WebSocket transport | Cognito ID token verification and expires with token |
| Client event `private_chat` | `{ to_user: peerId, message: text }` | Acknowledgement `{ message: ChatMessage }` or `{ error: string }` |
| Server event `private_chat` | Persisted ChatMessage | Delivered to connected participants on the same backend instance |

DynamoDB stores two copies of each message atomically, one per participant. History queries use the current verified user partition and the selected peer, so a client cannot query messages between two other accounts. This initial design assumes direct user-to-user conversations with a known Cognito subject; finding other users or restricting conversation initiation to marketplace transactions requires a future directory/membership policy. Conversation summaries currently group the caller's message records; at scale use a separate summary/index design. Multiple ECS instances share persistent history, but immediate socket delivery across instances needs a distributed Socket.IO adapter. Periodic history refresh is the initial cross-instance fallback.

### Implementation steps

1. Add the two Next.js GET proxies under `app/api/chat/conversations/route.ts` and `app/api/chat/conversations/[peerId]/messages/route.ts`. Forward the `limit` and encoded `before` query string. Use the authenticated server helper for initial chat data.
2. Copy/adapt DealPakki ChatList and BuyerEntry for real conversations. Replace BuyerListData with the response from `/api/chat/conversations`. Add selection and loading, empty and error states. Display peer ID until a verified public display-name contract exists.
3. Create the functional ChatWindow from the reference placeholder. When a peer is selected, fetch their latest messages. Keep older pages accessible via nextCursor, prepend older messages and deduplicate by message ID. Render sender/receiver based on verified own user ID, not on email or user input. Display timestamps and text.
4. Install `socket.io-client` in the frontend only when implementing this component. Socket.IO uses a direct WebSocket path and ordinary JSON proxies continue to use Next.js. The hosted app's existing ALB forwards `/api/v1/*` to Express, so the socket can connect directly on the app origin. Local development uses port 3000. Use a public origin only for the socket; `BACKEND_URL` remains the private server-side HTTP endpoint for normal proxies.

```ts
import { io } from "socket.io-client";

// Local development: NEXT_PUBLIC_CHAT_ORIGIN=http://localhost:3000.
// Deployed app: omit the variable and use window.location.origin.
const socket = io(process.env.NEXT_PUBLIC_CHAT_ORIGIN || window.location.origin, {
  path: "/api/v1/chat/socket.io",
  transports: ["websocket"],
  withCredentials: true,
});
```

Create this connection only in a client component/effect after verified login. The HttpOnly `tasks_id_token` cookie is included by the browser for the same host; Express reads and verifies it on handshake. For local testing, use localhost consistently for frontend and backend, so host-scoped cookie delivery works. The backend checks the Origin against CORS_ORIGIN. Nonbrowser test clients may pass an explicit ID token in Socket.IO auth. The browser does not need to read or copy the HttpOnly cookie. Register event handlers once, disconnect them on unmount/signout, and handle expired token by returning to sign-in. If connecting to a separate API hostname use a deliberate secure authentication design; the application-origin ALB path avoids cross-domain cookie issues.

5. In ChatWindow send messages via `socket.timeout(5000).emitWithAck("private_chat", { to_user: peerId, message: text })`. Show sending state, handle the acknowledgement and deduplicate against the emitted persisted message. Never send `from_user` to establish identity. Disable send while disconnected and show error/retry when persistence fails. A timed-out message may have been stored; reconcile history before retrying instead of inserting a duplicate locally.
6. Refresh history and conversation summaries on reconnection, window focus and periodically while chat is open. This also discovers messages sent through other ECS instances until an adapter is introduced. WebSocket-only transport avoids long-polling routing/stickiness dependencies. For instant cross-instance delivery plan a Redis-compatible Socket.IO adapter and ECS networking, then run a two-instance test.
7. Complete the reference page by mounting ChatList, ChatWindow and optional ChatterInfo together. Add a link from an authorized product seller view only once a public seller/catalog contract is available. The chat backend currently allows direct messaging to a known subject.

Acceptance checks: two browser sessions, connect with valid tokens; missing/invalid token is rejected; send a message and observe it at both participants; refresh and see history; other conversation access cannot reveal unrelated messages; disconnect/reconnect; token expiry; two ECS tasks with periodic history catch-up. Offline tests already exercise real sockets with mocked verification and DynamoDB writes.

Official reference: [Socket.IO middleware](https://socket.io/docs/v4/middlewares) and [rooms](https://socket.io/docs/v4/rooms/).

## 10. Step 6G — Payments testing and implementation plan

**Can payments be tested without integration? Yes, at the unit and mocked API levels.** You can test order price calculation, payment state transitions, failed/successful responses, duplicate request and webhook handling without a payment account or real money. There is currently only a `backend/src/models/payments.ts` model file, so a payment service/route and a provider interface or mockable SDK dependency must be written before meaningful payment tests can run. No Stripe implementation was added in this review.

Recommended sequence:

1. Decide currency, payment methods, refund and cancellation rules. For a marketplace receiving money for other sellers, decide the seller onboarding/payout model before live checkout. Current order model is a private exercise with pending/cancelled status.
2. Build an Express payment service that accepts an authenticated user's order ID and derives the amount/currency from stored order information. Extend the order state machine (for example payment_pending, paid, failed) and restrict transitions. Create `data/payments.ts`, a payment table or verified transaction record and necessary IAM/config as part of this design.
3. Use a narrow mockable provider interface for creating payment sessions/intents, and mock provider results in Vitest. Add tests for owner checks, correct amount/currency, replay, failures and mismatched or out-of-order events. A deterministic fake provider can return fixture results during a test without contacting Stripe. Do not expose a mock-success endpoint as a live payment path.
4. Implement a webhook route accepting the raw request body before Express JSON parsing. Verify the provider signature, deduplicate event IDs, confirm order/payment ID and amount/currency, and conditionally transition persisted state. Unit-test valid/invalid synthetic signed events and replay handling without real money.
5. For actual integration testing use Stripe's test environment and test credentials, with the Stripe CLI forwarding test webhooks to the local backend. This requires a Stripe test account and network connectivity but does not charge real money. Keep provider secrets in the backend environment or deployment secret references; never in frontend code. Verify success, decline, cancellation, duplicate webhooks and order status by reading the backend after the payment UI returns.
6. Only after the backend contract and tests exist, add Next.js payment initiation/status proxies and checkout UI using the selected Stripe-supported UI. A success URL or browser callback alone cannot establish that an order was paid. DealPakki's frontend has no complete checkout workflow to port.

Official references: [Stripe testing](https://docs.stripe.com/testing), [webhook verification](https://docs.stripe.com/webhooks/signature), and [testing webhooks locally](https://docs.stripe.com/stripe-cli/use-cli).

## 11. Implementation order and verification checklist

| Phase | Deliverable | Completion check |
|---|---|---|
| 1 | Authentication and shared navigation | Verified profile on refresh, sign-out, expired token handling, existing task UI still works. |
| 2 | Private products list/detail/forms | All CRUD works through Next.js proxy, validated backend fields, ownership isolation. |
| 3 | Standalone upload/download | S3 signing tested, actual PUT/download works in test environment, keys stored only with supported records. |
| 4 | Blogs | CRUD, search/category/date filtering, pagination and author checks. |
| 5 | Orders | Calculated totals, repeat-safe creation, cancellation and ownership. |
| 6 | Chat | Two users can exchange and reload messages, connection errors handled. Cross-instance history refresh tested. |
| 7 | Marketplace catalog expansion | Public browse, filters, seller/profile and media access are explicitly implemented before copying public listing behavior. |
| 8 | Payments | Mocked API tests then Stripe test integration, verified webhook state and checkout UI. |

For each completed phase, run from the target frontend directory:

```powershell
npm ci
npm test
npm run build
npm run dev
```

Run backend `npm run build` and `npm test` when making any supporting API changes. The current backend suite passed 13 tests, including local file-signing and local Socket.IO verification. Terraform validation passed. Apply infrastructure only in the intended environment when ready for actual service testing, then use a dedicated test user or test accounts. The new S3 bucket and chat DynamoDB table require provisioning. No infrastructure was applied during this implementation.

### Reference files in the target project

- `backend/src/routes/fileRoute.ts` — signed upload and download routes.
- `backend/src/routes/chatRoute.ts` — chat REST routes and Socket.IO handshake/events.
- `backend/src/data/chat.ts` — persistent participant-scoped message data.
- `backend/src/middleware/auth.ts` — shared Cognito ID-token verification.
- `backend/src/filesChat.test.ts` — offline S3 signing and local socket tests.
- `infra/storage.tf`, `infra/database.tf`, `infra/iam.tf`, `infra/ecs_backend.tf` — storage, chat table, backend role and runtime configuration.

This is the revised frontend plan. Implementation of the React component migrations remains for the next phase; the files/chat changes in this turn are backend and infrastructure source changes.

## Incremental storefront foundation

The current homepage now composes `components/HeroSection/index.tsx`, `components/BrowseCategories/index.tsx`, and `components/ProductListings/index.tsx`. `app/layout.tsx` provides the shared Navbar and Footer. The existing TaskBoard and Cognito form remain in `components/TasksBoard` and `components/LoginComponent`, with the working task screen at `/tasks`. The basic `/profile` page reuses the Cognito auth form and verifies signed-in identity using Express `/api/v1/users/me`.

The copied `categories/[id]`, `chat`, `product/[id]`, `profile/*` and `user-center/*` directories are correctly placed under `frontend/app` because they are browser pages. Use `frontend/app/api` only for `route.ts` HTTP handlers that forward data requests or perform server operations. Page routes and API routes may have similar but independent names, for example `/product/123` is a page while `/api/products/123` is a JSON proxy. Product detail pages now use `/products/[id]`, with their JSON proxy under `/api/products/[id]`.

The 89 original copied files are staged with their relative paths under `frontend/reference/dealpakki`. They are excluded from active TypeScript checking and Docker builds until migrated. This preserves the source and avoids activating missing Firebase, Redux and obsolete API dependencies. To continue, compare the reference component to the active replacement, migrate the needed props/state/dependencies, and copy adapted code into the matching active `app` or `components` directory. The category/product/chat/profile subpages and legal pages currently provide explicit incremental placeholders where their feature is not connected. They do not call the old APIs.

The verified authentication wiring and JSON proxy scaffolding are now in place. Continue Step 6B by implementing the private product listing, detail and create/edit UI using those proxies. The homepage catalogue will require the public marketplace access pattern described in Step 6B. No fake product records were added. Keep `/tasks` as the working development feature and verify it after each increment.
## Corrected frontend routing foundation

The active application matches the proposed structure. All browser pages use `app/.../page.tsx`, while JSON handlers use `app/api/.../route.ts`. The `/tasks` page and `/api/tasks` CRUD proxies are restored. Product details use `/products/[id]`, and the account API uses `/api/users/me`. The compatibility `/api/auth/me` route and the task/profile pages now verify identity through the Express user endpoint. The shared `lib/types.ts` contains the API contracts from this plan.

The proxy handlers for products, blogs, orders, signed files and chat history are already implemented, including order idempotency-header forwarding. The corresponding feature pages are scaffolds; their actual React UI and data-loading behavior are intentionally the next implementation steps. Continue with Step 6B product listings, detail and creation UI, then proceed through the remaining feature phases. Keep the existing Task Manager available at `/tasks` and the DealPakki reference tree staged separately.
