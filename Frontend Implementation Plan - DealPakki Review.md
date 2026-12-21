# Frontend implementation plan — DealPakki reference

PakkiDeal has a live public catalogue, seller profiles and listing publication, multi-image upload, private favourites, buyer/seller offers and negotiation, reviews, moderation, offline deal confirmation, seller tracking details, and seller activity. The local emulator hosts the updated frontend and backend. Section 13 is the current phased roadmap and acceptance checklist. Sections 1-12 preserve learning sequence.

## 1. Modernized PakkiDeal - architecture, connections and study path

### 1.1 Design and feature navigation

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

### 1.2 Actual source tree (grouped by responsibility)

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

### 1.3 End-to-end request architecture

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

### 1.4 API and file connection map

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

### 1.5 Database and infrastructure connections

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

### 1.6 Recommended study sequence (hands-on exercises)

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

### 1.7 Engineering checklist before each extension

- Identify whether the feature is public, account-owned, participant-owned or moderator-only.
- Write or update the backend model, route validation and DynamoDB access pattern before adding frontend calls.
- Define the Next API route and typed frontend response; compose the page and client component using the current design system.
- Consider loading, empty, error, disabled, mobile layout and retry behavior.
- Verify request origin, identity and authorization server-side; never trust a client-supplied owner or amount for a protected transaction.
- Run tests for anonymous, owner, other account and relevant concurrency cases, then validate infrastructure and document the new file connections in this section.

Offline deals remain the current payment decision. Stripe Connect test-mode, carrier integration, distributed real-time delivery, Redis caching, background jobs and other outstanding work remain tracked in Section 13.

### 1.8 Modernization validation (21 December 2026)

- Tailwind v4/PostCSS installation, TypeScript checking and Next.js 16 optimized production build passed. Final frontend regression suite passed 7 tests across 5 files, including the new catalogue test for the shareable filter URL and euro-to-cents conversion.
- Frontend image built in the local emulator host, pushed to ECR and redeployed through ECS. Backend and frontend each report one desired and one running task.
- Browser checks at desktop 1440px and true mobile 390px covered the storefront, search, real existing listing detail, signed-in account dashboard and place-listing form. The account mobile overflow found during review was corrected; the final viewport and document width both measured 390px for home, search and account.
- Live website and search routes returned 200, anonymous offers returned 401, the public catalogue returned 200 and Tasks page returned 200. No catalogue listings were created, modified or removed for the design review.
- New offer actions, upload previews and profile settings retain their existing proxy and Express contracts. Further manual end-to-end testing of actual writes continues with the exercises in Section 14.6.



#### Next payment integration (selected: Stripe Connect test mode)

1. Create a test platform and decide the Connect charge type, based on the responsibility for charges, refunds, disputes and payouts. The current deal model has one buyer and one seller. Review direct charges versus destination charges and separate charges/transfers before choosing. [Stripe Connect charge types](https://docs.stripe.com/connect/charges)
2. Add connected-account IDs and capability status to seller records; keep account onboarding URLs and provider credentials server-side. Implement and test onboarding with test accounts. [Stripe marketplace guide](https://docs.stripe.com/connect/marketplace)
3. Add a payment state separate from offer state. Start checkout for an accepted offer only after checking buyer identity, seller readiness and the accepted amount/currency. Use an idempotency key and validate the session reference before updating payment status.
4. Store and verify webhook events with the raw request body and signing secret. Make event handling idempotent and test retries, failures, duplicate messages and refunds. [Stripe webhook documentation](https://docs.stripe.com/events/manage-webhook-endpoints)
5. Test connected accounts, payment collection and transfers in Stripe's sandbox without live money movement. Keep escrow and payout release rules pending provider and business approval. [Stripe Connect testing](https://docs.stripe.com/connect/testing)

Further local acceptance tests: recovery code delivery, real multiple-image and seller-photo upload/streaming, shipment display, moderator role assignment and authorized report resolution, and account rate-limit behavior under load. Unit and integration mocks plus live offer smoke tests cover the central transaction workflow; these additional service-level checks remain explicit release exercises.
