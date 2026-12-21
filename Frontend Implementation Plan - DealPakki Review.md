# Frontend implementation plan — DealPakki reference

PakkiDeal has a live public catalogue, seller profiles and listing publication, multi-image upload, private favourites, buyer/seller offers and negotiation, reviews, moderation, offline deal confirmation, seller tracking details, and seller activity. The local emulator hosts the updated frontend and backend. Section 13 is the current phased roadmap and acceptance checklist. Sections 1-12 preserve learning sequence.

## Current reading guide

- **Section 14** is the current code map and practical study path. Start here to understand the redesigned application.
- **Section 13** tracks the marketplace feature phases and remaining provider/scaling decisions.
- **Sections 4-10** explain the original feature implementation and request flows.
- **Section 4.5** explains the Tasks ALB authentication correction.
- **Section 12** records the benchmark and earlier implementation decisions.

## 1. Goal and current baseline
The target frontend now uses the supported Next.js 16.5.3 and React 19.3.1 release, along with compatible React DOM and Node 24 type packages. Next.js 16 is Active LTS. The existing Node.js 24 runtime and TypeScript 5 setup meet the documented minimum requirements. Use the existing App Router, Cognito, server-side API proxies, CSS and Express architecture as the starting point. The redesigned frontend now uses Tailwind CSS v4 through PostCSS alongside shared CSS and Lucide icons.

Current local application URLs are `http://localhost:4306` (Next.js) and `http://localhost:3000` (Express). The infrastructure uses the same container ports, with the ALB routing `/api/v1/*` to Express and the remaining browser routes to Next.js. The frontend server's `BACKEND_URL` is assigned by Terraform for ECS and by the local environment for local development.

### Backend Information

| Feature | Backend state | Available API |
|---|---|---|
| Tasks | Existing working CRUD | `/api/v1/tasks` and `/api/v1/tasks/:id` |
| Users | Verified identity and editable profile | `GET /api/v1/users/me`, `/api/v1/marketplace/profile` |
| Products | Owner-scoped CRUD plus publication and public catalogue | `/api/v1/products`, `/api/v1/products/:id`, `/api/v1/catalogue` |
| Blogs | Private author-scoped CRUD | `/api/v1/blogs`, `/api/v1/blogs/:id` |
| Orders | Owner-scoped product orders | `/api/v1/orders`, `/api/v1/orders/:id`, `POST /api/v1/orders/:id/cancel` |
| Files | Signed private upload and download URLs | `POST /api/v1/files/signed-url`, `GET /api/v1/files/download-url?key=...` |
| Chat | Persistent conversation list/history and authenticated WebSocket | `/api/v1/chat/conversations`, `/api/v1/chat/conversations/:peerId/messages`, Socket.IO path `/api/v1/chat/socket.io` |
| Offers and trust | Persisted versioned offers, reviews, favourites and moderation | `/api/v1/marketplace/*` |
| Payments | Offline deals first; Stripe Connect test-mode planned | Payment initiation and webhook contracts still need implementation |

File and chat backend implementations include Terraform definitions and local environment variables. Their offline test suite uses real request routing and local signing or sockets with mocked AWS dependencies. Actual bucket/table provisioning, credentials and service integration remain necessary for a complete live workflow.

## 2. Frontend Information

The supported private MVP screens are implemented in the target frontend. 

Start with the existing `frontend/app/page.tsx`, `components/TasksBoard/TaskBoard.tsx`, `components/LoginComponent/AuthWrapper.tsx`, `components/LoginComponent/AuthForm.tsx`, `lib/backend.ts`, `lib/types.ts` and `lib/cognito.ts`. They are the reference for correct Next.js server/client communication.

Current feature layout (major files):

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
    blogs/new/page.tsx
    blogs/[id]/page.tsx
    orders/page.tsx
    orders/new/page.tsx
    orders/[id]/page.tsx
    files/page.tsx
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
    Navbar/index.tsx
    ProductListings/
    ProductPage/
    PrivateFeature.tsx      # protected page shell
    ChatContainer/
    UploadPicker.tsx
    BlogBoard.tsx
    OrderBoard.tsx
  lib/
    backend.ts               # server-only forwarding and verified identity
    client-api.ts            # browser JSON fetch helper
    request-origin.ts        # write-origin verification
    cognito.ts               # existing
    types.ts                 # typed API responses
```

**Modernization implemented:** Tailwind CSS v4, original storefront imagery, dedicated search, listing detail gallery, responsive account dashboard and styled seller/offer/chat workflows. See Section 14 for the current design and study path.

The frontend now includes `socket.io-client` for chat. The backend already declares the server library and a dev-only client for automated testing.

### API types

The shared interfaces are implemented in `frontend/lib/types.ts`. Study them before changing the backend response shape:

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

## 4. Step 6A — Authentication and navigation (implemented foundation)

### 4.1 Learn the request flow

1. Open `frontend/components/LoginComponent/AuthForm.tsx`. It is a client component: form inputs, mode, validation messages and pending state live in React. The browser POSTs email/password to `/api/auth/signin`; signup and confirmation use their respective endpoints.
2. Open `frontend/app/api/auth/signin/route.ts`. This server handler calls Cognito using `frontend/lib/cognito.ts`. It accepts an ID token in the response and sets the `tasks_id_token` cookie with HttpOnly, SameSite=Lax, path `/`, expiration and `Secure` under HTTPS. Signup and confirm remain in Cognito. No application password is saved to DynamoDB.
3. Open `frontend/lib/backend.ts`. `backendFetch()` awaits `cookies()`, reads the token in server code and forwards it as `Authorization: Bearer ...` to Express. `proxy()` forwards JSON and HTTP status back to Next.js. The browser only sees the API response.
4. Open `backend/src/middleware/auth.ts`. Express verifies signature, issuer, client audience, token type, expiration and subject. Inspect `backend/src/routes/usersRoute.ts`, which returns verified `{ id, email }` for the caller. The subject ID is the stable user ownership key across products, blogs, orders and chat.
5. Open `frontend/app/api/users/me/route.ts` (GET), `frontend/app/api/auth/me/route.ts` (compatibility response), and `getCurrentUser()` in `frontend/lib/backend.ts`. The latter returns `null` for missing/invalid identity and throws for an operational error. React `cache` reuses the result during a server render so the layout and page do not duplicate verification.
6. Open `frontend/components/Navbar/index.tsx`. The async Server Component loads the verified user and shows Sign in or My account. This makes the shared layout request-aware. `AuthWrapper` shows login or signed-in content and handles signout with a disabled button and visible failures. `router.refresh()` requests updated server content after session changes. The Tasks page, profile page and PrivateFeature repeat the verified user check for protected content.
7. `frontend/components/PrivateFeature.tsx` is used by private products, blogs, orders, files and chat. It loads the current user, gates client components behind AuthWrapper and shows identity errors. The backend still enforces ownership for each resource independently.

### 4.2 Same-origin write protection

Implemented `frontend/lib/request-origin.ts` to compare Origin (or Referer if Origin is absent) to `APP_ORIGIN` and reject unmatched, missing or opaque origins with 403. The Next.js proxy checks state-changing methods, and the signup/signin/confirm/signout handlers use the same validation. GET requests continue through the existing read path. `APP_ORIGIN=http://localhost:4306` is present in local environment settings; `infra/ecs_frontend.tf` sets the HTTPS application domain for deployed requests. Use `localhost` consistently in the browser. When manually testing a Next.js mutation with Postman, include the correct application Origin; direct Express testing uses its authenticated Bearer API. Review [Next.js authentication](https://nextjs.org/docs/app/guides/authentication) and the [OWASP origin verification guidance](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html).

### 4.3 Footer positioning and shared layout — fixed

The earlier layout rendered Navbar, page content and Footer in sequence. Short pages did not occupy the entire viewport, so the footer appeared directly after the page body and moved upwards during navigation. Review these files:

- `frontend/app/layout.tsx` — contains the shared shell for all routes. A `div.site-content` surrounds `{children}` between Navbar and Footer.
- `frontend/app/globals.css` — the CSS defines the vertical layout and named classes for the shell. The body uses `min-height: 100vh`, `min-height: 100dvh`, `display: flex`, and `flex-direction: column`. The content wrapper uses `flex: 1 0 auto`, which fills unused vertical space, and the header/footer use `flex-shrink: 0`.
- `frontend/components/Footer/index.tsx` — footer links, branding and presentation (keep shared content here). Adjust its colour, padding and links using `.market-footer` in `globals.css`.

```css
body {
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
}
.site-content { flex: 1 0 auto; width: 100%; }
.market-header, .market-footer { flex-shrink: 0; }
```

This produces a footer at the bottom of short pages and after the content of long pages, without covering controls or overlapping scrollable content. Test by opening home, `/profile`, `/chat`, and a long product list; then resize to mobile. Modify this global shell whenever a future footer layout issue affects multiple pages.

### 4.4 Review checklist

- Done: shared navigation, sign-in/up/confirmation, signout, verified profile, same-origin API proxy, origin-protected writes, cookie attributes, route layout and error states.
- Done: verified account state in Navbar and existing task screen protected.
- Pending: live Cognito registration/confirmation, login, reload, logout, expiration and invalid-session testing with actual configured resources. Token renewal/refresh, password reset/change, MFA, social login and profile attribute editing depend on product requirements and are not implemented. Use Cognito for credentials; design a user profile table only for additional application-specific data.
- Pending: locations, public search, seller identity, business-specific privacy/terms. They require the corresponding catalogue and legal content decisions described in Section 2.

## 5. Step 6B — Products and listing creation (implemented private MVP)

### 5.1 Understand the complete flow

```text
Browser /products -> PrivateFeature gets verified identity
  -> ProductBoard (client) GET /api/products?page=1&limit=20
  -> app/api/products/route.ts -> proxy -> Express /api/v1/products
  -> backend routes/productRoutes.ts -> data/products.ts -> DynamoDB
  -> Paginated<Product> -> React state -> ProductCard
```

The current Product shape is `id`, `userId`, `name`, `description`, `price` (integer minor units), `createdAt`. Confirm it in both `backend/src/models/products.ts` and `frontend/lib/types.ts`. Currency has not been chosen yet, so the UI explicitly labels amounts as minor units. The backend currently owns all product access by userId; public marketplace browsing and buying other users' listings are not available.

### 5.2 Study the API layer first

1. Open `frontend/app/api/products/route.ts`. `GET` forwards the query string so page and limit reach Express; `POST` forwards the original JSON body. There is no separate backend URL in client components.
2. Open `frontend/app/api/products/[id]/route.ts`. It exports GET/PATCH/DELETE. In Next.js 16, context params are promises: `const { id } = await params;`. Use `encodeURIComponent(id)` when constructing the backend path.
3. Open `frontend/lib/client-api.ts`. Import `api<T>()` in a client component; it adds JSON headers, preserves caller headers, handles a 204 empty response, parses JSON and throws API error messages. This is reused in TaskBoard and the marketplace feature components.
4. Test with the frontend running and a provisioned products table. Sign in, open Network tools, and inspect `/api/products`. The response is `{ data, total, page, limit }`. A signed-out request should be unauthorized; use direct Express with a valid token when examining the backend separately.

```ts
const result = await api<Paginated<Product>>("/api/products?page=1&limit=20");
```

### 5.3 Study the list and cards

1. `frontend/app/products/page.tsx` and `app/profile/manage-listings/page.tsx` render the same `PrivateFeature` + `ProductBoard`, demonstrating component reuse instead of two separate list implementations.
2. `frontend/components/ProductListings/ProductBoard.tsx` is a client component. The `page` state triggers an effect with an AbortController. It starts in loading state, clears obsolete results/errors, loads the current page and cancels work when the page changes or component unmounts.
3. Inspect the render branches: error with Retry, loading, empty and grid. The grid maps `result.data` to `ProductCard`, using `product.id` as the React key.
4. `ProductCard.tsx` receives a typed Product prop. The link encodes the ID into `/products/[id]`. Previous and Next buttons use `page` and `result.total`, so the last page cannot be exceeded.
5. Learning exercise: change page size to 5 in the request, inspect returned `limit`, verify Next/Previous and inspect how React rerenders the card grid. Restore the chosen page size after testing.

### 5.4 Learn create, detail, edit and delete

1. `/products/new` renders `components/ProductPage/ProductForm.tsx` without a product prop. Form state captures `name`, `description`, and `price`. The submit handler validates that price is a non-negative integer and calls POST `/api/products`.
2. Inspect the request body. It contains only editable product attributes. Express supplies owner, ID and timestamps. On success the component navigates to `/products/{id}`. The button is disabled while saving; failed requests surface backend validation errors.
3. `/products/[id]/page.tsx` is a Server Component that awaits the route params and passes the ID to `components/ProductPage/index.tsx` (client detail loader). The loader GETs the item and renders the same ProductForm with the returned product, demonstrating shared create/edit UI.
4. When a product prop exists, ProductForm initializes fields and uses PATCH. It displays save success. Delete asks for confirmation, calls DELETE, handles HTTP 204 and routes back to the product list. If the ID is missing or belongs to another owner, display the backend's 404 error safely.
5. Learning exercise: add an allowed UI field only after changing backend model, validator, route mapping, data layer, and frontend type. Do not copy unsupported category or picture fields into the POST payload and assume persistence.

### 5.5 future catalogue decisions

Public marketplace expansion is now implemented through the separate catalogue read API, product publication fields, seller metadata and image routes. Read Section 13 for the current model, offer reservation and remaining production work. Existing private orders remain a learning feature; offline marketplace deals use the separate buyer/seller offer workflow.

Acceptance exercises: create, list, view, edit, delete, pagination, invalid price, retry after error and cross-user 404. ProductForm has an automated test for its create payload and navigation; use a real test user to verify storage.
## 6. Step 6C — File upload and media preview (implemented standalone)

### 6.1 Understand the three network operations

1. Open `/files` (protected by PrivateFeature) and `components/UploadPicker.tsx`. It stores the chosen File in React state, validates supported MIME types and the 10 MiB application limit, and calls the Next.js signing handler.
2. Inspect `app/api/files/signed-url/route.ts` and `backend/src/routes/fileRoute.ts`. POST `/api/files/signed-url` accepts `{ contentType, size }`; Express constructs an owner-scoped object key and signs an S3 PUT for five minutes. It returns `{ key, uploadUrl, method, headers, expiresIn }`.
3. The browser performs a separate PUT to the returned URL with the raw File and required headers. It does not forward the Cognito token to storage. The browser sets Content-Length from the file body. A successful signing response does not imply upload success; the UI sets its success state only after the actual PUT succeeds.
4. The component retains `key`, which represents the durable object identity. To retrieve a private file it calls `/api/files/download-url?key=...`, with URL-encoded key. The backend checks the owner prefix and signs a GET. The UI displays an expiring download link. Do not persist the signed URL itself.

### 6.2 Learning steps and integration

- Check `lib/types.ts` for SignedUpload/SignedDownload. Use Network tools to see the signing POST, S3 PUT and download signing GET. Examine error handling for rejected MIME/size or unavailable bucket.
- Set local `UPLOADS_BUCKET=tasks-dev-uploads` and a browser-reachable S3/Floci endpoint. The deployed bucket name comes from Terraform. `infra/storage.tf` defines private bucket, encryption, CORS and HTTPS policy for AWS, and `infra/iam.tf` grants limited access to the backend. Apply to a test environment before an actual PUT. Storage and requests can incur usage charges.
- Exercise one PNG upload and download, expired URL, disallowed file type, oversize file and another user's key. The backend offline tests verified signing using test credentials, without uploading bytes. The browser workflow needs live storage.
- Next design product/blog attachment metadata (for example an array of owner-scoped object keys with limits). Verify file existence/metadata and content before publishing, add orphan cleanup and retention policy, and expose media only when the listing is authorized/public. `ProductForm` intentionally has no image attachment field yet. Adapt DealPakki's AdImage multi-step component when that contract is available.

Reference: [S3 presigned uploads](https://docs.aws.amazon.com/AmazonS3/latest/userguide/PresignedUrlUploadObject.html).

## 7. Step 6D — Blogs (implemented private MVP)

1. Open `app/blogs/page.tsx`, `app/blogs/new/page.tsx`, `app/blogs/[id]/page.tsx`. These pages use PrivateFeature and the components exported from `components/BlogBoard.tsx`.
2. Follow `BlogBoard` state for `q`, category, `sortDate` and page. Changing a filter resets the page. The effect constructs URLSearchParams, sends GET `/api/blogs`, reads pagination data and aborts stale requests. React shows loading/error/empty states and maps Blog cards with stable IDs.
3. Inspect `BlogForm`. The create POST accepts title, content, category and summary. The edit form uses PATCH and sends the same permitted attributes. Backend derives authorId and timestamp fields. DELETE is available with confirmation and redirects to the list on success.
4. `BlogDetail` loads an individual record through `/api/blogs/:id`; it passes the Blog to BlogForm. Text is rendered safely using React fields, without arbitrary HTML rendering. Public publication and rich-text rendering require separate policy and content sanitization decisions.
5. Exercise create, category/search filter, sort date, pagination, view/edit, delete, required title/content and ownership filtering. The current DynamoDB access pattern is private author-scoped. Public blog visibility, image attachments and global search are pending.

## 8. Step 6E — Orders (implemented private pending/cancelled workflow)

1. Open `app/orders/page.tsx`, `/orders/new`, `/orders/[id]` and `components/OrderBoard.tsx`. The list component fetches paginated orders through `/api/orders` and shows stored amount and status. Follow page state, loading and `OrderDetail` link.
2. `OrderForm` loads the verified user's products across pages via `/api/products`, provides a product selector and quantity input, validates a positive integer and sends POST `/api/orders`. The request contains productId and quantity only. The server looks up its price and computes unitPrice/totalPrice; the browser cannot determine the payable amount.
3. Inspect the `useRef` holding the Idempotency-Key. Generate `crypto.randomUUID()` once per intended order and reuse it across retries. Product or quantity changes reset the key. `app/api/orders/route.ts` forwards this specific header. A repeated matching request returns the existing order; reusing the key for a different product or quantity returns 409. This is why a stable key is important when network responses are lost.
4. `OrderDetail` fetches the stored order using `/api/orders/:id`, displays the immutable unit price and total and exposes cancel for pending orders. POST `/api/orders/:id/cancel` triggers a conditional backend transition; it returns the updated state. It does not initiate a payment.
5. Test creation, quantity validation, retry with same header, conflicting key, other-user 404, pending cancellation, refresh. The private exercise permits the user's own products. A real marketplace requires buyer/seller access, public product discovery, currency, stock checks, shipping, refund and cancellation rules. Paid status is deliberately unavailable until payment integration.

## 9. Step 6F — Persistent chat (implemented basic direct messaging)

### 9.1 Learn the server and client connection

1. Open `app/chat/page.tsx` or `app/chat/[peerId]/page.tsx`. These obtain the verified Cognito user via `getCurrentUser()` and render `components/ChatContainer/ChatBoard.tsx` under PrivateFeature. The peer selector accepts another known account ID (the user profile displays its verified ID). Discovery and seller name lookup are pending.
2. History uses JSON GET proxies: `/api/chat/conversations` lists peers and latest messages; `/api/chat/conversations/:peerId/messages?limit=50&before=...` returns chronological messages in one page and a cursor for older messages. Express queries only the verified caller's partition. The Board fetches initial history, merges by message ID and sorts by timestamp, loads older pages and aborts stale history requests when switching peers.
3. The `socket.io-client` dependency opens a WebSocket-only connection using path `/api/v1/chat/socket.io`, `withCredentials: true`, and `NEXT_PUBLIC_CHAT_ORIGIN=http://localhost:3000` for local browser development. For ECS, the public app origin routes this path through the ALB to Express; the Docker build omits local `.env`, so the client falls back to `window.location.origin`. Browser cookies travel on the same host and Socket.IO verifies the Cognito ID token from the handshake. Express enforces allowed Origin and token expiry. Keep localhost consistent between both services.
4. Study the `useEffect` which manages socket connection/disconnection, subscriptions, timers and cleanup. It keeps a socket ref so send can check connectivity, and a peer ref so incoming messages affect only the selected conversation. A persisted `private_chat` event contains verified senderId, receiverId, message, timestamp and ID. It updates the conversation preview and merges into history without duplicate rows.
5. Send uses `socket.timeout(5000).emitWithAck("private_chat", { to_user, message })`. The server writes both participant copies atomically before delivery and acknowledgement. The UI shows sending/disconnected/error states, rejects blank or oversized input and does not send an arbitrary sender identity. If the acknowledgement times out, reconcile history before retrying because the server may have persisted the original message.
6. Refresh history and conversation summaries every ten seconds, on focus and after reconnect. This catches up messages written through other ECS tasks, while immediate socket events are available to participants connected to the same task. Real-time cross-instance delivery needs a distributed Socket.IO adapter (for example Redis with appropriate infrastructure), and the current conversation summary query should be replaced with a dedicated summary/index for large histories.

### 9.2 Learning and integration tests

Open two browser profiles with different test users, copy each verified account ID, start a conversation, send messages, load older history, refresh and reconnect. Verify that neither user can see unrelated conversations. Expire the token and re-sign-in. Backend tests already cover local sockets with mocked AWS. Real frontend chat requires a provisioned `CHAT_TABLE`, Cognito and both services running. Public listing details now expose seller display data and link to chat, with blocking and reporting implemented. A general user directory, cross-instance instant delivery and complete abuse moderation policies remain.

References: [Socket.IO middleware](https://socket.io/docs/v4/middlewares), [rooms](https://socket.io/docs/v4/rooms/).

## 10. Step 6G — Payments (pending decision and implementation)

The order screens support pending and cancelled orders. A payment API, Stripe integration and checkout UI are not implemented; the existing `backend/src/models/payments.ts` is a type-only starting point. The reference DealPakki frontend also does not contain a complete payment workflow.

Learning sequence:

1. Decide currency, payment methods, refund and cancellation rules, inventory and whether the business receives funds for third-party sellers. For marketplace payments, decide seller onboarding and payout design before selecting an integration.
2. Build an Express payment service that accepts an authenticated user's order ID and derives amount/currency from the stored order. Design payment and order states (`payment_pending`, `paid`, `failed`, refunded as appropriate), conditional transitions, payment records and backend IAM/config.
3. Define a mockable provider interface for creating sessions/payment intents. Unit-test success, failure, ownership, amounts and repeated requests with a fake provider before contacting Stripe. Never enable a mock-success endpoint as a live payment path.
4. Add a raw-body webhook route before Express JSON parsing. Verify signature, provider payment/amount/currency and order ID, deduplicate event IDs atomically, and enforce correct order transition. Test valid/invalid synthetic signed events, duplicate events and mismatches locally.
5. Then use Stripe test environment/test keys and Stripe CLI forwarding to test the actual provider integration without charging real money. Keep secrets server-side. Verify declined, completed, cancelled and duplicate webhook flows. Check payment state from the backend after returning to the UI; a success page does not itself prove payment.
6. Only once the backend contract exists, add Next.js initiation/status proxies and a suitable Stripe checkout UI. Update OrderDetail with payment actions and server-confirmed payment state. The current pending workflow is intentionally separate.

References: [Stripe testing](https://docs.stripe.com/testing), [webhook signature verification](https://docs.stripe.com/webhooks/signature).

## 11. Run, verify and continue learning

Local launch: VS Code **Full stack (F5)** starts Next.js on 4306 and Express on 3000. Alternatively use `npm run dev` in separate `frontend` and `backend` terminals. Frontend development commands:

```powershell
cd frontend
npm ci
npm test
npx tsc --noEmit
npm run build
npm run dev
```

Stop the running dev server before a production build if needed. Test a new feature with Network tools and the Express terminal. Reading a page and fetching its data are separate requests, and protected writes need a same-origin cookie-based Next.js request. Do not put secrets in `NEXT_PUBLIC_*` variables. Provision the intended development infrastructure tables and S3 bucket before authenticated CRUD/uploads; Terraform plan and validation precede deployment. Cognito IDs, local endpoint, frontend `BACKEND_URL`, `APP_ORIGIN` and `NEXT_PUBLIC_CHAT_ORIGIN` must align with the environment. The latter is a local public origin override; deployment uses the app origin through ALB. Never copy the reference project's Firebase credentials to the target.

| Exercise order | Feature | Implementation status | Next test / decision |
|---|---|---|---|
| 1 | Authentication/navigation and footer | Implemented | Test full real Cognito session lifecycle and short/long pages. |
| 2 | Products | Implemented private CRUD | Run actual create/read/edit/delete, understand shared form and paginated list. Decide catalogue schema and currency. |
| 3 | Files | Implemented standalone | Provision/test storage, then attach authorized keys to products/blogs. |
| 4 | Blogs | Implemented private CRUD | Verify search/filter, ownership and safe content; decide public blog publication. |
| 5 | Orders | Implemented private order/cancel | Verify idempotency, snapshot price and access; decide buyer/seller/inventory model. |
| 6 | Chat | Implemented basic messaging/history | Two authenticated users, refresh and reconnect; decide discovery and cross-instance instant delivery. |
| 7 | Marketplace catalog expansion | Pending backend design | Public listings, categories/search, seller display, location, ratings, comments, media and exchange/bids. |
| 8 | Payments and launch | Pending design and integration | Payment service/state/webhook/checkout, legal content, deployment and real integration testing. |

### Learning tip for each feature

Start by reading the backend route and data module, then the matching Next.js `route.ts`, then the page and client component. Trace one request from input, React state, fetch, proxy, Express validation, DynamoDB command and response to React rerender. Change one small behavior and run the test/build before starting the next. The existing DealPakki reference files are there for comparison, so migrate their visual elements gradually into the working typed components rather than wholesale importing the legacy state and API logic.

### Local emulator deployment notes (December 2026)

The deployed local Tasks stack now provisions required tables, the private uploads bucket and the corresponding IAM/task environment variables. The Floci private discovery namespace is `tasks-dev.internal`; `backend.tasks-dev.internal:3000` avoids a conflicting older HTTP-only namespace. The deployed frontend uses the same server-side proxy flow as local development.

The Floci HTTPS deployment enables `FILE_RELAY_ENABLED=true` and passes `UPLOADS_BUCKET` to Next.js. Its browser file URLs are rewritten to `/api/files/transfer`, which verifies the Cognito identity, exact emulator endpoint, bucket, owner-scoped key and signature metadata before forwarding the signed upload/download internally. The PUT checks same-origin, declared length and 10 MiB size; downloads are delivered as attachments. The relay is disabled for AWS and ordinary local debugger development, which retain direct signed S3 URLs. This avoids browser mixed-content and LAN DNS issues without changing the workstation certificate store.


## 12. Marketplace benchmark and original implementation decisions (historical comparison)

PakkiDeal currently has a private seller workspace and a public storefront shell. Use these working marketplace workflows to guide the next increments while keeping the existing application design.

| Benchmark | Current PakkiDeal gap | Planned implementation |
|---|---|---|
| DoneDeal and Adverts.ie allow visitors to browse categories and search available listings. | Products are caller-owned; the homepage has category navigation and a catalogue placeholder. | Public listing read model, category pages, search, filters and pagination. |
| DoneDeal provides a place-ad workflow with price, location and photographs, then manages ads from an account dashboard. | Private product CRUD and standalone file uploads exist. | Listing publication lifecycle, currency, location and authorized product media. |
| eBay provides watchlists, listing management and account history. | Profile, messages and orders exist as private features. | Saved listings, seller workspace, buyer/seller history and notification preferences. |

Sources: [DoneDeal introduction](https://hello.donedeal.ie/hc/en-us/articles/202755791-Introduction-to-DoneDeal), [DoneDeal listing workflow](https://hello.donedeal.ie/hc/en-us/articles/201251851-How-to-place-an-ad), [Adverts.ie](https://www.adverts.ie/), [eBay profile](https://www.ebay.com/help/selling/selling/ebay-profile-page?id=5185).

### 12.1 Public marketplace catalogue (implemented baseline; see Section 13)

1. Decide the listing fields with examples: title, description, category, condition, amount and currency, location, seller display name, image references, and draft/published/sold/withdrawn status. Keep private user information out of public responses.
2. Add a public read contract and DynamoDB access patterns for published listings by category and date. Choose bounded pagination and a search strategy. Keep seller create/update/delete endpoints protected and enforce ownership.
3. Implement and test publication transitions, including an unpublished item, a published item, a withdrawn item and requests from a different owner. Verify anonymous visitors can only retrieve published records.
4. Add corresponding Next.js API handlers, a category route, storefront list and listing detail. Build filters and loading/empty/error states from real response data. Use the existing typed client API and proxy helpers.
5. Improve navigation with Browse categories, Place listing and My account; put seller tools, messages, orders, files and Tasks in the authenticated account area. Test navigation logged out and logged in. Maintain the existing routes while moving links.

### 12.2 Listing media and seller dashboard (Step 6C)

1. Attach authorized file keys to each listing and validate ownership server-side. Define public access through a separate approved image delivery strategy.
2. Build photo selection, preview, upload progress and removal; only publish a listing when mandatory fields and media checks pass.
3. Add draft, active, sold and withdrawn views to My listings. Test edit, publish, withdraw and ownership across two accounts.

### 12.3 Buyer interactions, saved listings and chat (Steps 6E and 6F)

1. Add a saved-listing model keyed by the verified buyer and listing. Support save/remove and a private saved-items page. Decide notification rules for saved searches later.
2. Expose a safe public seller identity on published records, then connect a Contact seller action to the existing chat peer route. Add conversation access rules, block/report, and moderation decisions before public discovery.
3. Redesign orders around independent buyer and seller IDs plus an immutable price/currency snapshot. Define inventory and conditional state transitions. Test that strangers cannot view orders and that buyers cannot order their own listings.
4. Follow Step 6G for mock provider tests, signed webhooks and Stripe test-mode integration once the transaction model is decided.

### 12.4 Code-reading checklist

Read one function at a time, beginning with TasksPage, TaskBoard, client api, GET/POST/PUT/PATCH/DELETE handlers, backendFetch, proxy, getCurrentUser, auth, verifyCognitoToken, and the five data functions in backend/src/data/tasks.ts. For each, identify its arguments, awaited operations, return value, error behavior, and whether it runs in the browser or on the server. Repeat this exercise for products, files, blogs, orders and chat as you implement the milestones above.

### 12.5 Original request completion audit (21 December 2026)

| Item | Status | Evidence / remaining work |
|---|---|---|
| Tasks authentication | Fixed and deployed | ALB priority 10 excludes the website Tasks route; anonymous page and authenticated API returned 200, anonymous API returned 401. |
| Marketplace benchmark | Documented | Section 12 compares DoneDeal, Adverts.ie and eBay workflows. |
| Current setup | Working private feature foundation | Public storefront catalogue and buyer/seller workflows require the backend contracts in 12.1?12.3. |
| Learning comments | Expanded | Named functions across active frontend and backend, plus Express route handlers, now include explanations of inputs, state, validation, persistence and results. |
| Future implementation | Pending | Follow sections 12.1?12.3, then the payments steps in section 10. Run end-to-end feature acceptance tests after each increment. |

Additional technical follow-up: replace in-memory list pagination with bounded DynamoDB cursor queries for large datasets; Tasks currently queries only one DynamoDB page. Review conditional task update/delete operations for concurrent deletion. Decide token refresh and account recovery UX, then test expired sessions and reconnect. Keep these changes in later increments with their corresponding feature tests.


## 13. PakkiDeal marketplace roadmap ? all four phases (21 December 2026)

This section supersedes the earlier catalogue placeholder and private-only marketplace assumptions. The learning goal is the full buyer/seller path: discover a published product, contact the seller, propose an amount, negotiate, accept, complete the deal, and review the other participant. Existing Tasks, blogs and standalone files remain accessible from My account. EUR is the initial currency; amounts are integer cents in DynamoDB. A deal is completed by buyer confirmation in this version. No money changes hands through PakkiDeal yet.

### 13.1 Phase 1 ? MVP

| Feature | Implementation status | Learning / acceptance step |
|---|---|---|
| Authentication | Signup, sign-in, sign-out and Cognito password recovery source implemented | Verify recovery email/code in the actual pool; expiry and refresh UX remain. |
| Profile | Display name, private contact and location saved; seller listing link/dashboard | Verify across two users; public profile photo upload and listing-context display implemented; full seller page remains. |
| Product listings | Private CRUD, draft/published/expired and protected reserved/sold states | Existing products default to draft. Publish a new listing and check anonymous access. |
| Photos | Multiple signed uploads (max eight), publication image streaming | Verify image content and upload/download against real S3/emulator; add image cleanup and previews. |
| Categories, keyword search, filters and sorting | Public catalogue with status/date and status/price indexes, cursor pages, location text, condition and price range | Search a later page if a filtered page is empty. Nearby radius/geocoding and dedicated search service remain. |
| Bidding | Persisted buyer/seller copies, versioned make/counter/accept/reject/cancel/complete actions | Test concurrent acceptance on one listing; exactly one offer reserves it. |
| Socket.IO chat | Existing direct chat linked from published listing; block checks on sending | Verify two browsers, reconnect, expiry and blocked message. |
| Listing status | Draft, available, reserved, sold, expired (manual expiry) | Accept reserves atomically; buyer confirmation marks sold; cancellation releases reservation. Automated expiration remains. |

**Learning sequence**

1. Read backend/src/models/products.ts and data/products.ts. Understand why the original owner/product composite key is retained and reserved/sold products reject owner edits. Look at infra/database.tf for the two global secondary indexes keyed by listing status and sorted by date/price.
2. Read backend/src/routes/catalogueRoutes.ts. The public route queries only available entries, re-reads base records consistently to avoid exposing recently withdrawn listings, selects public fields and returns an opaque cursor. The public image handler checks the available product and attached key before streaming bytes. The browser never receives an S3 credential.
3. Read frontend/components/ProductPage/ProductForm.tsx. Select category, condition, location and status. Prices entered in EUR become cents. Each selected file requests a signed URL, uploads bytes and attaches its key when saving. The file relay remains available in the local emulator.
4. Open the storefront and inspect /api/catalogue requests. Compare the query to the Express route. Test newest/oldest and price indexes, filters and pagination. Open a listing to view details, contact the seller, save it and make an offer.
5. Read backend/src/models/marketplace.ts and data/marketplace.ts. The marketplace table stores each offer under both participants. The transaction verifies the listing is available when creating an offer; the version condition prevents stale writes. Acceptance reserves the product in that same transaction; completion confirms sold. A different user cannot read a participant's records.
6. Read frontend/components/OfferBoard.tsx and corresponding Next.js API handlers. React renders the available actions from the offer state; Express enforces the real rules. Use two test accounts for buyer and seller. Make, counter, accept and complete an offer; reject an invalid turn, stale version and self-offer.

### 13.2 Phase 2 ? Trust and engagement

| Feature | Implementation status / remaining work |
|---|---|
| Favourites | Private wishlist save, list and remove implemented. |
| Notifications | Persistent offer activity feed and polling implemented. Message notifications, unread counters, push/socket notification delivery remain. |
| Ratings and reviews | Completed-deal reviews, one per participant, public seller reviews implemented. Add aggregate reputation, moderation and report tools. |
| Reporting and blocking | Listing reports, private blocks and bid/chat creation checks implemented. Add block-aware profile discovery, report moderation policies and automated abuse controls. |
| Admin dashboard | Cognito marketplace-admin group and role-protected report/dispute queue with review statuses implemented. Assign membership explicitly; test 403 for ordinary accounts. User management, takedown, appeal and audit trail are pending. |
| Location | Text-based location filtering implemented. Geocoding, radius queries, privacy decisions and map UI remain. |

Test review attempts before completing a deal, duplicated reviews and unauthorized admin requests. A report should enter the moderation queue; test separate moderator and ordinary accounts. Block a peer and verify new messages and offers fail. Check the account feed after another user counters.

### 13.3 Phase 3 ? Monetization and advanced workflows

| Feature | Status | Next implementation sequence |
|---|---|---|
| Payments | Offline deals selected; Stripe Connect test-mode next | Design Stripe Connect seller onboarding and test checkout; follow section 10. A completed offline deal does not indicate payment. |
| Escrow | Pending regulated provider and business decision | Determine whether the provider can legally hold and release funds, dispute timelines and refunds; design signed webhook state transitions. |
| Delivery | Seller-provided carrier and tracking number implemented for accepted offers | Add private shipping addresses, carrier integration and signed tracking webhooks. Test access for both deal participants. |
| Disputes | Participant submission to moderator queue implemented | Add evidence, moderator resolution, appeal and payment adjustments only after payment model defined. |
| Promoted listings | Pending payment and advertising policy | Define campaign duration, impressions, purchased visibility and expiry; mark sponsored placement clearly. |
| Recommendations | Category-based related-listing navigation implemented | Add location and consent-based personalized ranking after evaluation. |
| Seller dashboard | Owned listing counts, offer counts, completed deal count and agreed value implemented | Record qualified views and conversion metrics; provide time-range and actual revenue only after payments exist. |

Required dependencies: provider credentials/test account, supported marketplace payout model, currency and tax treatment, refund rules, shipping provider, and data retention decisions. Mock provider tests precede real provider integration. Do not equate an offline confirmed deal with payment settlement.

### 13.4 Phase 4 ? Scaling and backend technical features

| Feature | Current status and next action |
|---|---|
| JWT, ownership, role authorization | Implemented; verify every new endpoint and admin claim. |
| Validation, errors, logging, CORS | Existing middleware plus listing/offer/report validation. Add structured correlation IDs and report moderation audit events. |
| Rate limiting | Process-local authenticated marketplace request and socket send limits implemented; distributed per-account/IP limits, Redis and edge WAF remain. |
| Pagination and indexing | Public listing cursor and two GSIs implemented; owner and offer list currently query all matching pages, migrate to cursor lists. |
| Caching and advanced search | Pending Redis and search service. Benchmark workload before provision; invalidate on publication, reservation and sale. |
| WebSockets | Existing persistent chat; distributed adapter and notification delivery pending. |
| S3 | Private signed uploads and published image streaming implemented; add cleanup, image processing and cache invalidation. |
| Health checks and infrastructure autoscaling | Existing ALB/ECS and Terraform task scaling; validate capacity and alarm policies under realistic loads. |
| Automated tests | Existing tests plus marketplace authorization, catalogue and atomic transition regression cases. Add two-user end-to-end emulator tests, real S3 recovery and provider test integration. |
| CI/CD | CI workflow validates backend/frontend tests and builds; authorized environment deployment and rollback automation remain. |
| Graceful shutdown | SIGINT/SIGTERM handling closes Socket.IO/HTTP server with bounded timeout. Test ECS drain and recovery. |
| Background jobs | Pending listing expiry, abandoned image cleanup, notification outbox and payment reconciliation. Use idempotent jobs and conditional updates. |

The code is source-implemented as indicated above. Production readiness requires all integration checks, moderation and provider decisions. Preserve the Tasks ALB routing correction in section 4.5.

### 13.5 Verified local deployment and monetization decision

21 December 2026: Terraform applied the marketplace table, both product indexes and Cognito moderator group to the local emulator. Existing product and Tasks tables were preserved. Both ECS images built and rolled out. Anonymous catalogue returned 200, anonymous offers and moderation returned 401, and Tasks still returned its page with HTTP 200. A temporary two-account integration test successfully created a published listing, created an offer, countered, accepted, checked that the reserved listing was removed from public access, completed the deal, submitted a review and confirmed that an ordinary user cannot access moderation (403). Test-created records and users were removed afterwards. Final backend regression suite passed 21 tests, frontend suite passed 6 tests, and both production Docker builds passed after the additional shipment, rate-limit and profile-photo changes. The frontend price test now reflects EUR input and integer-cent storage. The final deployed routes returned 200 for both catalogue sort indexes, 401 for anonymous offers and administration, 307 from /profile/bid to /offers, and 200 for /tasks. Both ECS services report one running task and one desired task.

The chosen business sequence is offline buyer/seller deals first, with Stripe Connect test-mode as the next payment integration. The accepted offer snapshot supplies a starting point for checkout; seller onboarding, Stripe connected accounts, payment intents or Checkout Sessions, verified webhooks, idempotency, refunds and payout rules must be developed against a test Stripe account. Escrow remains a business/provider capability decision. No live charge or financial settlement is enabled in the offline deal path.

#### Next payment integration (selected: Stripe Connect test mode)

1. Create a test platform and decide the Connect charge type, based on the responsibility for charges, refunds, disputes and payouts. The current deal model has one buyer and one seller. Review direct charges versus destination charges and separate charges/transfers before choosing. [Stripe Connect charge types](https://docs.stripe.com/connect/charges)
2. Add connected-account IDs and capability status to seller records; keep account onboarding URLs and provider credentials server-side. Implement and test onboarding with test accounts. [Stripe marketplace guide](https://docs.stripe.com/connect/marketplace)
3. Add a payment state separate from offer state. Start checkout for an accepted offer only after checking buyer identity, seller readiness and the accepted amount/currency. Use an idempotency key and validate the session reference before updating payment status.
4. Store and verify webhook events with the raw request body and signing secret. Make event handling idempotent and test retries, failures, duplicate messages and refunds. [Stripe webhook documentation](https://docs.stripe.com/events/manage-webhook-endpoints)
5. Test connected accounts, payment collection and transfers in Stripe's sandbox without live money movement. Keep escrow and payout release rules pending provider and business approval. [Stripe Connect testing](https://docs.stripe.com/connect/testing)

Further local acceptance tests: recovery code delivery, real multiple-image and seller-photo upload/streaming, shipment display, moderator role assignment and authorized report resolution, and account rate-limit behavior under load. Unit and integration mocks plus live offer smoke tests cover the central transaction workflow; these additional service-level checks remain explicit release exercises.


## 14. Modernized PakkiDeal - architecture, connections and study path

### 14.1 Design and feature navigation

The application uses a modern search-first storefront with a green and neutral visual system. Tailwind CSS v4 is installed through the PostCSS plugin; reusable semantic styles remain in app/globals.css. Lucide icons support labeled actions. The new hero photo and category photographs are original generated assets saved in frontend/public/marketplace-hero.webp and frontend/public/category-*.webp. The layout adapts to mobile, with a collapsible search filter panel and horizontal category navigation. The design takes inspiration from DoneDeal and Adverts.ie through category discovery, prominent search, pricing, seller contact, and account management.

References: [Adverts.ie](https://www.adverts.ie/), [DoneDeal introduction](https://hello.donedeal.ie/hc/en-us/articles/202755791-Introduction-to-DoneDeal), [Tailwind CSS Next.js setup](https://tailwindcss.com/docs/installation/framework-guides/nextjs).

| Visitor route | Purpose | Main component |
|---|---|---|
| / | Hero search, category shortcuts, newest available listings | HeroSection, BrowseCategories, ProductListings and Catalogue preview |
| /search?q=...&category=... | Shareable search URL, condition/location/price filters, sort and cursor pagination | app/search/page.tsx, ProductListings/Catalogue.tsx and ListingCard.tsx |
| /categories/[id] | Validate category slug; display the same catalogue with its filter applied | app/categories/[id]/page.tsx, Catalogue |
| /listings/[sellerId]/[id] | Anonymous public product detail, photo gallery, seller and reviews | app/listings/[sellerId]/[id]/page.tsx, ListingGallery and ListingActions |
| /profile | Verified account dashboard, navigation, profile settings and blocked accounts | AccountActivity, ProfileEditor, AuthWrapper |
| /profile/manage-listings or /products | Owner-only listing workspace | ProductBoard, ProductCard |
| /products/new or /products/[id] | Create or edit listings, upload photos and choose publication status | ProductForm, ProductPage/index.tsx |
| /offers | Negotiation, acceptance, cancellation, completion, shipment, review and dispute | OfferBoard; inline forms use versioned transitions |
| /chat or /chat/[peerId] | Private conversation list and message history | ChatBoard |
| /favourites | Private wishlist | FavouritesBoard |
| /orders, /blogs, /files, /tasks | Existing learning features and account tools | OrderBoard, BlogBoard, UploadPicker, TaskBoard |
| /admin | Group-protected moderation queue | ModerationBoard |
| /profile/security | Password recovery | ResetPassword |
| /profile/home, /profile/bid | Compatibility redirects | redirect to /profile, /offers |

### 14.2 Actual source tree (grouped by responsibility)

```text
00-express-next-tasks/
  .github/workflows/validate.yml   # CI executes tests and builds
  .vscode/launch.json              # local full-stack F5 debugging
  frontend/
    package.json, package-lock.json
    postcss.config.mjs             # Tailwind v4 PostCSS plugin
    next.config.js, tsconfig.json  # standalone output and aliases
    Dockerfile                     # builds Next standalone runtime
    public/                        # images and original hero photo
    app/
      layout.tsx                   # shared Navbar, content wrapper, Footer
      globals.css                  # Tailwind import, theme and reusable styles
      page.tsx                     # public storefront
      search/page.tsx              # URL search/filter entry point
      categories/[id]/page.tsx
      listings/[sellerId]/[id]/page.tsx
      profile/page.tsx, profile/{home,bid,manage-listings,security}/page.tsx
      products/page.tsx, products/{[id],new}/page.tsx
      offers/, chat/, favourites/, files/, blogs/, orders/, tasks/, admin/
      user-center/{privacy,t&c}/
      api/                         # HTTP route handlers, auth and backend proxy
        auth/, users/me/, catalogue/, products/, offers/, favourites/
        market-profile/, dashboard/, notifications/, blocks/, reports/
        admin/reports/, chat/, files/, blogs/, orders/, tasks/, health/
    components/
      Navbar/, Footer/, HeroSection/, BrowseCategories/
      ProductListings/             # Catalogue, ListingCard, ListingGallery,
                                   # ListingActions, ProductBoard, ProductCard
      ProductPage/                 # ProductDetail and ProductForm
      ProfileEditor.tsx, AccountActivity.tsx, OfferBoard.tsx
      LoginComponent/              # AuthForm, AuthWrapper, ResetPassword
      ChatContainer/ChatBoard.tsx
      FavouritesBoard.tsx, ModerationBoard.tsx, BlogBoard.tsx
      OrderBoard.tsx, UploadPicker.tsx, TasksBoard/TaskBoard.tsx
      FeaturePage.tsx, PrivateFeature.tsx
    lib/{backend,client-api,cognito,request-origin,emulator-file-transfer,types,categories}.ts
    reference/dealpakki/           # legacy reference excluded from active build
  backend/
    package.json, package-lock.json, tsconfig.json, Dockerfile
    src/
      app.ts                       # initializes Express and HTTP/Socket.IO server
      routes/                      # HTTP handlers and chat socket setup
      middleware/                  # auth, validation, errors, logging, rate limit
      models/                      # TypeScript entity contracts
      data/                        # DynamoDB access and transactions
      database/dynamoClient.ts     # shared SDK DocumentClient
      *.test.ts                   # Vitest/Supertest regression tests
  infra/
    main.tf, variables.tf, outputs.tf, backend.tf
    network.tf, alb.tf, dns.tf, service_discovery.tf
    cognito.tf, database.tf, storage.tf, iam.tf
    ecr.tf, ecs_cluster.tf, ecs_frontend.tf, ecs_backend.tf
    modules/ecs-service/           # reusable task/service/autoscaling module
    floci.tfvars, backend.floci.hcl # local emulator configuration
```

### 14.3 End-to-end request architecture

```mermaid
flowchart LR
 B[Browser] --> LB[ALB HTTPS]
 LB -->|website routes / and /api/*| N[Next.js App Router]
 LB -->|API hostname /api/v1/* /health| E[Express]
 N --> P[Server proxy backend.ts]
 P -->|Bearer token from HttpOnly cookie| E
 N -->|signup signin recovery| C[Cognito]
 E --> A[auth and validation middleware]
 E -->|public catalogue read| D[Data modules]
 A --> R[Protected route handlers]
 R --> D
 D --> DB[(DynamoDB)]
 R --> S[(Private S3 bucket)]
 B -->|Socket.IO handshake and private_chat| E
```

Next server components can call backendFetch directly (listing detail, verified identity). Client components call api<T>, which invokes a same-origin Next API route. The route delegates to proxy for JSON that retains the upstream status and bearer token. Image route handlers forward streams using backendFetch and NextResponse. Login and recovery handlers call Cognito through the server-side SDK client. Public catalogue reads are anonymous; owner data, offers, and account tools are authenticated. All writes still require backend authorization even if buttons are hidden. The original Tasks URL must reach Next.js on the website host; see Section 4.5.

### 14.4 API and file connection map

Use this table to locate the exact browser action, Next HTTP handler, Express handler, and persistence layer. A bracket denotes a dynamic parameter folder. Paths in the Next column are relative to frontend/app/api; backend files are relative to backend/src.

| Feature / UI | Next route path | Express path and router | Data function / service |
|---|---|---|---|
| AuthForm, ResetPassword | auth/signin, signup, confirm, reset, signout, me | users/me for verified session | lib/cognito.ts for Cognito commands; middleware/auth.ts verifies ID token |
| Catalogue search and listing cards | catalogue/route.ts | GET /api/v1/catalogue -> routes/catalogueRoutes.ts | product status/date or status/price index; getProduct for consistent available status |
| Listing detail / gallery | catalogue/[sellerId]/[id]/route.ts; images/[index]; seller-photo | GET /api/v1/catalogue/:sellerId/:id and image/photo paths | data/products.ts getProduct, data/marketplace.ts getRecord/listRecords, S3 GetObject |
| ProductBoard, ProductForm | products/route.ts, products/[id]/route.ts | /api/v1/products -> routes/productRoutes.ts | data/products.ts list/get/create/update/delete; validateProduct |
| ProfileEditor | market-profile, blocks, blocks/[id] | /api/v1/marketplace/profile and blocks -> marketplaceRoutes.ts | data/marketplace.ts getRecord, putRecord, listRecords, deleteRecord |
| AccountActivity | dashboard, notifications | /api/v1/marketplace/dashboard, notifications | listProducts and offer copies |
| ListingActions / OfferBoard | offers, offers/[id] | /api/v1/marketplace/offers, offers/:id | makeOffer, getOffer, changeOffer; TransactWriteCommand |
| Shipment, review, dispute | offers/[id]/shipment, review, dispute | /api/v1/marketplace/offers/:id/{shipment,review,dispute} | shipOffer, writeReview, moderation record |
| FavouritesBoard | favourites, favourites/[sellerId]/[id] | /api/v1/marketplace/favourites | putRecord, deleteRecord, listRecords |
| ModerationBoard / reports | reports, admin/reports, admin/reports/[id] | /api/v1/marketplace/reports and admin/reports | moderation partition, verified Cognito group |
| UploadPicker / ProductForm / ProfileEditor | files/signed-url, download-url, transfer | /api/v1/files -> routes/fileRoute.ts | S3Client, signed PutObject/GetObject; emulator relay only on local deployment |
| ChatBoard | chat/conversations and chat/conversations/[peerId]/messages | /api/v1/chat -> routes/chatRoute.ts; socket.io path /api/v1/chat/socket.io | data/chat.ts listConversations, listMessages, saveMessage (two participant copies), block check |
| Blogs | blogs, blogs/[id] | /api/v1/blogs -> blogsRoute.ts | data/blogs.ts and validateBlog |
| Orders | orders, orders/[id], orders/[id]/cancel | /api/v1/orders -> orderRoutes.ts | data/orders.ts, getProduct, conditional create/cancel |
| TasksBoard | tasks and tasks/[id] | /api/v1/tasks -> taskRoutes.ts; legacy /tasks on API host | data/tasks.ts and validateTask |
| ALB health | health | Express /health | plain JSON health checks |

### 14.5 Database and infrastructure connections

| Table | Partition key | Sort key | How it is used |
|---|---|---|---|
| tasks | userId | taskId | Task CRUD under the verified user |
| products | userId | productId | Draft and published listing, photo keys, price cents, location and status |
| blogs | userId | blogId | Author-owned content |
| orders | userId | orderId | Existing private order workflow and idempotent price snapshot |
| chat | userId | messageKey | Both participant copies; peer-prefix query and history cursor |
| marketplace | userId | recordKey | Profile, offers, favourites, reviews, blocks, moderation |

Products has two GSIs, listing-status-created (status and createdAt) and listing-status-price (status and price). Catalogue queries only available entries, then re-reads base records consistently to avoid exposing a recently withdrawn or reserved item. Filtering applies to each cursor page; a page can be empty even when later matches exist. Marketplace record keys include offer#id, favourite#seller#product, profile, review#offer#reviewer, block#peer and moderation reports under moderation#reports. Offer transitions use a version condition and transaction updating both participant copies and the listing status.

```mermaid
stateDiagram-v2
 [*] --> Draft
 Draft --> Available: seller publishes
 Available --> Reserved: offer accepted atomically
 Reserved --> Available: cancel accepted offer
 Reserved --> Sold: buyer confirms completion
 Available --> Expired: seller withdraws/expiry
 Expired --> Available: republish
```

Read infra/database.tf to see those key definitions, infra/iam.tf for table/index and S3 actions, infra/ecs_backend.tf and ecs_frontend.tf for runtime variables, infra/cognito.tf for the user pool, client and admin group, and infra/alb.tf for route priorities and health paths. S3 bucket access stays private, with seller-scoped upload keys and a public listing photo handler that checks attached image keys. The local emulator uses a same-origin transfer relay because the emulator storage endpoint is HTTP.

### 14.6 Recommended study sequence (hands-on exercises)

Work in VS Code with the Full stack launch configuration, localhost:4306 and localhost:3000. Use the existing local backend environment and a test Cognito user. For each stage read the code in the order shown, set a breakpoint, perform the indicated browser action, inspect Network and Express logs and rerun tests before changing behavior.

1. **Layout and styling.** Read frontend/app/layout.tsx, globals.css, postcss.config.mjs, Navbar/index.tsx, Footer/index.tsx and app/page.tsx. Understand Tailwind import and CSS theme, flex footer, responsive grid and server component rendering. Change heading spacing as an exercise.
2. **Public search.** Trace Hero section form to app/search/page.tsx (await searchParams), Catalogue (controlled inputs and URL query, filtering, cursor stack), ListingCard, api<T>, app/api/catalogue/route.ts, proxy, Express catalogueRoutes, products.ts getProduct and DynamoDB GSI. Test sort, price filter and category, copy the URL into a new tab and verify the same filters. Study effect cleanup/AbortController and why cents are computed for API filters.
3. **Authentication.** Read AuthForm, AuthWrapper, api/auth/signin/route.ts, lib/cognito, lib/backend, request-origin, backend auth middleware and usersRoute. Trace sign-in to HttpOnly cookie and bearer header; then sign out and verify a protected API returns 401. Never log the entire token.
4. **Task CRUD as a smaller exercise.** Study app/tasks/page.tsx, TasksBoard, app/api/tasks/(route.ts and [id]/route.ts), taskRoutes, validateTask and data/tasks.ts. Create, toggle, rename and delete one task; compare PUT vs PATCH and check the owner partition. Re-read Section 4.5 to understand why the ALB routes /tasks to Next.js.
5. **Seller publication and photos.** Follow app/products/new/page.tsx, PrivateFeature, ProductForm (React input state, object URL preview, signed upload, cents conversion, POST/PATCH), Next products route, validateProduct, productRoutes, products.ts and fileRoute. Create a draft, check it is hidden anonymously, set available and verify a second visitor can see it. Remove a selected photo and observe cleanup.
6. **Public product page.** Read app/listings/[sellerId]/[id]/page.tsx (server fetch), ListingGallery (selected image index), ListingActions (buyer interaction state), the public photo route and catalogueRoutes. Verify unavailable listings return 404. See how images are served by Next as streams rather than downloaded into browser code as credentials.
7. **Offer transaction.** Read OfferBoard, app/api/offers route, marketplaceRoutes, models/marketplace and data/marketplace. Use two accounts to make, counter, accept, cancel or complete an offline deal. Inspect the two participant copies of offer#id and the product status. Explain how the version guard prevents a stale UI from overwriting changes. Then test shipment details and completed-deal review.
8. **Profile and engagement.** Trace ProfileEditor, AccountActivity, FavouritesBoard, user/me, market-profile, dashboard, notifications, blocks and favourite handlers. Compare private profile details to the public listing projection. Test favourites and block/unblock.
9. **Live chat.** Review ChatBoard effects (history, reconnect, selected peer, merging incoming messages), REST chat handlers, attachChat(), auth handshake and data/chat.ts. Open two browser profiles, send a message, reload and verify persistence. Test the blocked-peer rejection.
10. **Moderation, tests and deployment.** Read ModerationBoard, admin report routes and Cognito group check. Read backend/src/marketplace.test.ts, products.test.ts, filesChat.test.ts and frontend component tests. Run npm test in both packages, npm run build, then inspect Dockerfiles and infra/modules/ecs-service/main.tf. Follow the local deployment notes in Section 13.5.

### 14.7 Engineering checklist before each extension

- Identify whether the feature is public, account-owned, participant-owned or moderator-only.
- Write or update the backend model, route validation and DynamoDB access pattern before adding frontend calls.
- Define the Next API route and typed frontend response; compose the page and client component using the current design system.
- Consider loading, empty, error, disabled, mobile layout and retry behavior.
- Verify request origin, identity and authorization server-side; never trust a client-supplied owner or amount for a protected transaction.
- Run tests for anonymous, owner, other account and relevant concurrency cases, then validate infrastructure and document the new file connections in this section.

Offline deals remain the current payment decision. Stripe Connect test-mode, carrier integration, distributed real-time delivery, Redis caching, background jobs and other outstanding work remain tracked in Section 13.

### 14.8 Modernization validation (21 December 2026)

- Tailwind v4/PostCSS installation, TypeScript checking and Next.js 16 optimized production build passed. Final frontend regression suite passed 7 tests across 5 files, including the new catalogue test for the shareable filter URL and euro-to-cents conversion.
- Frontend image built in the local emulator host, pushed to ECR and redeployed through ECS. Backend and frontend each report one desired and one running task.
- Browser checks at desktop 1440px and true mobile 390px covered the storefront, search, real existing listing detail, signed-in account dashboard and place-listing form. The account mobile overflow found during review was corrected; the final viewport and document width both measured 390px for home, search and account.
- Live website and search routes returned 200, anonymous offers returned 401, the public catalogue returned 200 and Tasks page returned 200. No catalogue listings were created, modified or removed for the design review.
- New offer actions, upload previews and profile settings retain their existing proxy and Express contracts. Further manual end-to-end testing of actual writes continues with the exercises in Section 14.6.
