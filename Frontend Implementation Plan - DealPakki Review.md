# Frontend implementation plan — DealPakki reference

PakkiDeal has a live public catalogue, seller profiles and listing publication, multi-image upload, private favourites, buyer/seller offers and negotiation, reviews, moderation, offline deal confirmation, seller tracking details, and seller activity. The local emulator hosts the updated frontend and backend.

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

Next server components can call backendFetch directly (listing detail, verified identity). Client components call api<T>, which invokes a same-origin Next API route. The route delegates to proxy for JSON that retains the upstream status and bearer token. Image route handlers forward streams using backendFetch and NextResponse. Login and recovery handlers call Cognito through the server-side SDK client. Public catalogue reads are anonymous; owner data, offers, and account tools are authenticated. All writes still require backend authorization even if buttons are hidden. The original Tasks URL must reach Next.js on the website host; see Section 2.2.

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
4. **Task CRUD as a smaller exercise.** Study app/tasks/page.tsx, TasksBoard, app/api/tasks/(route.ts and [id]/route.ts), taskRoutes, validateTask and data/tasks.ts. Create, toggle, rename and delete one task; compare PUT vs PATCH and check the owner partition. Re-read Section 2.2 to understand why the ALB routes /tasks to Next.js.
5. **Seller publication and photos.** Follow app/products/new/page.tsx, PrivateFeature, ProductForm (React input state, object URL preview, signed upload, cents conversion, POST/PATCH), Next products route, validateProduct, productRoutes, products.ts and fileRoute. Create a draft, check it is hidden anonymously, set available and verify a second visitor can see it. Remove a selected photo and observe cleanup.
6. **Public product page.** Read app/listings/[sellerId]/[id]/page.tsx (server fetch), ListingGallery (selected image index), ListingActions (buyer interaction state), the public photo route and catalogueRoutes. Verify unavailable listings return 404. See how images are served by Next as streams rather than downloaded into browser code as credentials.
7. **Offer transaction.** Read OfferBoard, app/api/offers route, marketplaceRoutes, models/marketplace and data/marketplace. Use two accounts to make, counter, accept, cancel or complete an offline deal. Inspect the two participant copies of offer#id and the product status. Explain how the version guard prevents a stale UI from overwriting changes. Then test shipment details and completed-deal review.
8. **Profile and engagement.** Trace ProfileEditor, AccountActivity, FavouritesBoard, user/me, market-profile, dashboard, notifications, blocks and favourite handlers. Compare private profile details to the public listing projection. Test favourites and block/unblock.
9. **Live chat.** Review ChatBoard effects (history, reconnect, selected peer, merging incoming messages), REST chat handlers, attachChat(), auth handshake and data/chat.ts. Open two browser profiles, send a message, reload and verify persistence. Test the blocked-peer rejection.
10. **Moderation, tests and deployment.** Read ModerationBoard, admin report routes and Cognito group check. Read backend/src/marketplace.test.ts, products.test.ts, filesChat.test.ts and frontend component tests. Run npm test in both packages, npm run build, then inspect Dockerfiles and infra/modules/ecs-service/main.tf. 


#### Next payment integration (selected: Stripe Connect test mode)

1. Create a test platform and decide the Connect charge type, based on the responsibility for charges, refunds, disputes and payouts. The current deal model has one buyer and one seller. Review direct charges versus destination charges and separate charges/transfers before choosing. [Stripe Connect charge types](https://docs.stripe.com/connect/charges)
2. Add connected-account IDs and capability status to seller records; keep account onboarding URLs and provider credentials server-side. Implement and test onboarding with test accounts. [Stripe marketplace guide](https://docs.stripe.com/connect/marketplace)
3. Add a payment state separate from offer state. Start checkout for an accepted offer only after checking buyer identity, seller readiness and the accepted amount/currency. Use an idempotency key and validate the session reference before updating payment status.
4. Store and verify webhook events with the raw request body and signing secret. Make event handling idempotent and test retries, failures, duplicate messages and refunds. [Stripe webhook documentation](https://docs.stripe.com/events/manage-webhook-endpoints)
5. Test connected accounts, payment collection and transfers in Stripe's sandbox without live money movement. Keep escrow and payout release rules pending provider and business approval. [Stripe Connect testing](https://docs.stripe.com/connect/testing)

Further local acceptance tests: recovery code delivery, real multiple-image and seller-photo upload/streaming, shipment display, moderator role assignment and authorized report resolution, and account rate-limit behavior under load. Unit and integration mocks plus live offer smoke tests cover the central transaction workflow; these additional service-level checks remain explicit release exercises.


# 2. Architecture Deployment design decisions

[Terraform deployment steps](infra/README.md#aws-terraform-deployment) · [Architecture diagram](architecture.svg) · [Floci troubleshooting](infra/troubleshooting.md)

## 2.1 Current design

Next.js and Express run as separate ECS Fargate services in the same cluster, with private task IPs across the configured availability zones. An internet-facing Application Load Balancer (ALB) occupies public subnets. Route 53 maps the app and API hostnames to the ALB. ACM provides the certificate for HTTPS on port 443, and port 80 redirects to HTTPS.

```mermaid
flowchart LR
  B[Browser] -->|HTTPS| ALB[Public ALB]
  ALB -->|Website and Next API routes| FE[Next.js :4306]
  ALB -->|API hostname and versioned API paths| BE[Express :3000]
  FE -->|Default AWS: public API HTTPS| ALB
  FE -->|Optional Cloud Map: private HTTP| BE
  FE --> C[Cognito]
  BE --> C
  BE --> D[(DynamoDB)]
  BE --> S[(Private S3)]
```

Next.js acts as the backend for frontend (BFF). It renders the storefront, manages authentication through Cognito and proxies browser API requests. Express verifies the forwarded Cognito ID token, enforces authorization and owns marketplace business logic and persistence. The browser also opens a direct Socket.IO connection through the ALB for live chat.

| Infrastructure | Responsibility | Terraform source |
|---|---|---|
| VPC, subnets, NAT and gateway endpoints | Private task networking, outbound access, S3 and DynamoDB connectivity | `infra/network.tf` |
| ALB, ACM and Route 53 | HTTPS ingress, hostname/path routing and target health | `infra/alb.tf`, `infra/dns.tf` |
| ECS and ECR | Independent frontend/backend containers, image registry and rolling deployments | `infra/ecs_*.tf`, `infra/ecr.tf`, `infra/modules/ecs-service/` |
| Cloud Map | Optional private DNS registration for backend tasks | `infra/service_discovery.tf` |
| Cognito and IAM | User authentication, admin group, task execution and application permissions | `infra/cognito.tf`, `infra/iam.tf` |
| DynamoDB and S3 | Six application tables, catalogue indexes and private media storage | `infra/database.tf`, `infra/storage.tf` |
| CloudWatch and autoscaling | Per-service log groups and CPU-based task scaling | `infra/modules/ecs-service/main.tf` |

The frontend security group accepts traffic on its application port from the ALB. The backend accepts its application port from the ALB and, when Cloud Map is enabled, from the frontend security group. ALB-to-task traffic uses HTTP. Tasks have no assigned public IPs. The linked SVG is a simplified illustration of the optional private backend path. The diagram above includes the public API path and current marketplace storage.

## 2.2 ALB routing and frontend API boundaries

The HTTPS listener evaluates rules in priority order (`infra/alb.tf`). Example hostnames below use the repository configuration placeholders.

| Priority | Request | Destination |
|---|---|---|
| 5 | `api.example.com` (all paths) | Express |
| 10 | Any hostname with `/health`, `/api/v1` or `/api/v1/*` | Express |
| Default | Website hostname and other unmatched paths | Next.js |

| Browser request on `tasks.example.com` | Expected handling |
|---|---|
| `/tasks` | Next.js page |
| `/api/tasks` | Next.js proxy to Express `/api/v1/tasks` |
| `/api/catalogue` | Next.js proxy to the anonymous catalogue API |
| `/api/health` | Next.js health endpoint |
| `/health` | Express health endpoint |
| `/api/v1/chat/socket.io` | Express Socket.IO WebSocket handshake |

Express retains the legacy `/tasks` API alias on the API hostname. The website `/tasks` page now reaches Next.js because the ALB path rule matches versioned API paths. The current chat client defaults to the website origin and uses credentials on its WebSocket connection. Keep that route reachable whenever ingress is redesigned.

## 2.3 Backend connectivity and design decisions

| Environment | Next.js runtime `BACKEND_URL` | Request path |
|---|---|---|
| Local full-stack development | `http://localhost:3000` | Next.js to local Express |
| AWS Terraform default | `https://api.example.com` | Next.js through the public ALB API hostname |
| Floci Terraform configuration | `http://backend.tasks-dev.internal:3000` | Next.js directly to Express via Cloud Map DNS |
| AWS with Cloud Map enabled | `http://backend.<namespace>:3000` | Next.js directly to Express via Cloud Map DNS |

- **Keep Cloud Map for Floci.** This avoids the earlier Node.js certificate trust failure on the emulator's public API hostname. Browser-facing HTTPS continues through the ALB. The private server-to-server connection uses HTTP within the task network.
- **Retain the current public ingress for the existing application.** Next.js handles REST requests from the storefront, while chat has a direct browser-to-Express connection. A narrower ingress model can be considered if that connection is preserved or redesigned.
- **Evaluate private routing for AWS.** Cloud Map is optional through `backend_discovery_namespace`. Decide based on network encryption requirements, DNS discovery and service-to-service traffic. Public API exposure is independently controlled by ALB rules and DNS aliases.
- **Verify actual workloads before changing capacity.** During a Floci 2.6.0 incident the cluster summary reported 28 running tasks despite one healthy frontend and one healthy backend. Compare per-service counts, task `lastStatus`, Docker containers, target health and application probes. [Stale counter checks](infra/troubleshooting.md#stale-floci-task-counter)

## 2.4 Architecture alternatives

| Option | Suitable use | Trade-off and required changes |
|---|---|---|
| Current shared ALB with app and API hostnames | Storefront, live chat and direct API consumers | Two public hostnames and a shared listener. Optional Cloud Map avoids the ALB for internal REST calls. |
| Shared ALB with only the website hostname | Browser-first marketplace | Reserve `/api/v1/chat/socket.io` for Express and decide which additional versioned routes need public access. Use private discovery for Next.js REST traffic. Remove the API alias and host rule after migrating clients. |
| Public ALB for Next.js, private Express | All browser traffic mediated by a frontend or dedicated gateway | Requires a WebSocket-capable relay or equivalent chat design, private discovery, updated listener/target-group dependencies and restricted backend ingress. |
| API Gateway with private ECS integration | External applications or partner-managed API access | Additional gateway and VPC Link configuration, authentication and operational cost. Socket.IO ingress requires a separate compatible path. |
| EC2 for one service and ECS for the other | Workloads needing host-level control | Additional patching, capacity management and stable private discovery or load balancing. |

## 2.5 Private service discovery

- **Cloud Map private DNS (implemented).** ECS registers backend task IPs in a private namespace. The service uses multivalue A records with a 10-second TTL. Next.js resolves `backend.tasks-dev.internal` in Floci. When tasks are replaced, verify their updated registration and allow for DNS caching. The Terraform variable defaults to `null` on AWS.
- **ECS Service Connect (alternative).** A future AWS deployment could use a shared namespace, named backend port mapping and a managed proxy with a client alias such as `http://backend:3000`. This requires service configuration and appropriate security group ingress. [AWS Service Connect configuration](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/create-service-connect.html)

Both options concern service-to-service connectivity. Public API routes are a separate ingress decision.

## 2.6 When to use API Gateway

The existing ALB, Next.js proxy and Express authorization cover the current storefront's REST and chat traffic. API Gateway is an optional future addition for separately managed external API consumers.

For mobile or partner REST clients, evaluate an HTTP API with a Cognito JWT authorizer and private integration to an internal ALB through VPC Link. Evaluate REST API if usage plans, API keys or per-client throttling are required. API keys identify usage clients, and an authorizer establishes identity and access. [HTTP API private integration](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-private-integration.html) · [JWT authorizer](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-jwt-authorizer.html) · [HTTP API vs REST API](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-vs-rest.html)

Before adding a gateway, define the client token contract. The existing Next.js proxy forwards a Cognito ID token. Scope-based gateway authorization requires reviewing the use of Cognito access tokens and the Express verifier. Retain the current Socket.IO path until a compatible chat transport has been designed and tested.

## 2.7 Local Floci deployment

Floci emulates the AWS infrastructure for local integration exercises. The existing LAN endpoint is `http://192.168.1.33:4566`. Terraform uses `infra/backend.floci.hcl` for emulator state and `infra/floci.tfvars` for private discovery and Cognito endpoint overrides. Keep the emulator state separate from real AWS state.

### Plan and apply infrastructure

From the repository root in PowerShell, with the Floci host running and the emulator registry reachable:

```powershell
.\scripts\deploy-local.ps1 -Endpoint http://192.168.1.33:4566
```

The script initializes the Floci Terraform backend, selects its separate Terraform data directory and saves `infra/floci.tfplan`. Review the plan before applying. To perform a fresh plan and apply using the same emulator configuration, run:

```powershell
.\scripts\deploy-local.ps1 -Endpoint http://192.168.1.33:4566 -Apply
```

For a manual plan/apply and state inspection, follow [Floci Terraform deployment](infra/README.md#floci-deployment). Always include `floci.tfvars` when planning against emulator state. Its `floci_backend.endpoint` is the container-accessible AWS endpoint, while `issuer_base_url` must match the issuer advertised by Floci Cognito. The frontend also receives `FILE_RELAY_ENABLED=true` for local transfers to the HTTP storage endpoint.

### Publish images and roll out services

After infrastructure is ready, build and push the frontend and backend images and force ECS deployments with the image deployment script. Use a shell initialized against the Floci Terraform state so its output lookups resolve the emulator resources.

```powershell
$env:TF_DATA_DIR = Join-Path (Get-Location) 'infra\.terraform-floci'
$env:AWS_ENDPOINT_URL = 'http://192.168.1.33:4566'
$env:AWS_ENDPOINT_URL_S3 = $env:AWS_ENDPOINT_URL
.\scripts\deploy-images-local.ps1 -Endpoint $env:AWS_ENDPOINT_URL
```

The Docker registry must be reachable and configured for the local emulator. The Bash equivalent for image publication is `scripts/deploy-local.sh`. Both scripts use the Terraform ECR and ECS outputs and publish the `latest` tag.

### Verify the deployed application

| Check | Expected result |
|---|---|
| ECS frontend and backend services | Desired tasks running and both ALB target groups healthy |
| Frontend task `BACKEND_URL` | `http://backend.tasks-dev.internal:3000` |
| Backend `/health` from within frontend task | HTTP 200 |
| `https://tasks.example.com/api/health` | HTTP 200 from Next.js |
| `https://api.example.com/health` | HTTP 200 from Express |
| Anonymous `GET /api/tasks` on website host | HTTP 401 |
| Anonymous `GET /api/catalogue` on website host | HTTP 200 |
| Signed-in `/tasks` page | Create, update and delete test task successfully |
| Marketplace | Publish a listing, view it anonymously, negotiate an offer using two accounts, and verify chat and image transfers |

Use the configured app/API domains and trust the local Floci CA for browser HTTPS. If a probe fails, check DNS and certificate trust, then the listener rules and target groups, then the task logs and private backend connection. For authentication failures compare the Cognito token issuer with the configured backend issuer. [Floci troubleshooting](infra/troubleshooting.md)

For real AWS deployments, use the separate AWS state configuration and follow [AWS Terraform deployment](infra/README.md#aws-terraform-deployment). The Floci endpoint and issuer overrides apply only to the local emulator.
