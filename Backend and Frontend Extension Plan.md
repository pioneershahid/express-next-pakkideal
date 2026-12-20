# Backend and frontend extension plan

## 1. Decision on the copied database folder

**You do not need `backend/database/` for the existing task application.** Your project already connects to DynamoDB in `backend/src/data/tasks.ts`. The database itself is provisioned by Terraform in `infra/database.tf`.

| File | Purpose | Decision |
|---|---|---|
| `backend/database/dynamoClient.js` | Creates a raw DynamoDB client and a document client using SDK v2 (`aws-sdk`). | Use the existing SDK v3 implementation instead. |
| `backend/database/database.js` | Re-exports the document client under an older module name. | Unnecessary for your current imports. |
| `backend/src/data/tasks.ts` | Creates SDK v3 clients and implements task persistence. | Keep and use as the pattern for other entities. |
| `infra/database.tf` | Creates the actual DynamoDB table with `userId` and `taskId` keys. | Keep. Add resources when new entities need persistence. |

The other project appears to have created a common database module so several routes could reuse the same client and configuration. Its comments also indicate a previous MongoDB implementation, so `database.js` likely served as a compatibility entry point during migration. This explanation is inferred from the copied files. I have not inspected the other project in full.

The copied module has specific integration problems in your application.

- It requires `aws-sdk` (v2), whereas your backend package declares `@aws-sdk/client-dynamodb` and `@aws-sdk/lib-dynamodb` (v3). Calls using `.promise()` need to become `docClient.send(new ...Command(...))`.
- It defaults to a fixed private-network endpoint and test credentials. Your existing implementation uses `AWS_ENDPOINT` only when supplied and allows the SDK credential provider to obtain credentials, including the ECS task role in AWS.
- Copied routes use `../database/dynamoClient` from `src/routes`, which resolves to `src/database/dynamoClient`, while your copied folder is outside `src`.
- `tsconfig.json` compiles `src` into `dist` and the Dockerfile copies only `src` into the build stage. The runtime receives `dist`. The copied external folder and JavaScript routers therefore will not be available in the normal production build.
- The legacy blog router expects a MongoDB collection, although the copied database module now exports DynamoDB.

When you have more than one DynamoDB-backed entity, create an optional shared **`backend/src/database/dynamoClient.ts`** using the existing v3 client construction from `data/tasks.ts`. Export the document client and import it into each data module. Keep table names and entity-specific CRUD operations in the respective data modules. The raw client only needs exporting if an actual caller uses it. You can also keep the shared client in `src/data/dynamoClient.ts`; either location fits the build. I recommend `src/database/` once you have multiple entities. Archive or remove the copied folder yourself after migrating any routes you choose to keep.

## 2. What `data/tasks.ts` does

The `data` folder is the persistence layer. It contains TypeScript source code; DynamoDB stores the actual records. `tasks.ts` is a file specific to the task resource.

| Function | DynamoDB operation | Reason |
|---|---|---|
| `listTasks(userId)` | Query | Finds tasks belonging to one user. |
| `getTask(userId, taskId)` | Get | Retrieves one record using both keys. |
| `createTask(...)` | Put | Generates a UUID and timestamp and writes a task. |
| `updateTask(...)` | Get, Update | Checks existence, constructs updates and returns updated values. |
| `deleteTask(...)` | Get, Delete | Checks existence and removes the record. |
| `toTask(item)` | Mapping | Converts the stored `taskId` field into the API's `id` property. |

`models/task.ts` defines the Task interface. `routes/taskRoutes.ts` handles HTTP requests, validation, status codes and filtering. The data module handles persistence. That division makes it possible to change persistence details independently of the React UI.

A request currently intended to list tasks travels through these files:

```text
Browser /api/tasks?limit=20
  -> frontend/app/api/tasks/route.ts
  -> frontend/lib/backend.ts (adds Cognito bearer token)
  -> Express app.ts (mounts router and auth)
  -> middleware/auth.ts (verifies token, assigns req.user.id)
  -> routes/taskRoutes.ts (calls listTasks)
  -> data/tasks.ts (queries by userId)
  -> DynamoDB tasks table
  -> JSON response back to the browser
```

The authenticated user ID comes from the verified Cognito `sub`. Every task lookup uses the user ID and task ID together. Follow the same ownership pattern for private new resources.

## 3. Step 1 — Restore a working backend baseline

Complete these changes yourself before adding features. The currently edited working tree has several issues.

1. In `backend/tsconfig.json`, restore `"esModuleInterop": true`. It was present in the committed version and supports your existing default imports.
2. In `backend/src/app.ts`, restore the typed `import taskRoutes from "./routes/taskRoutes";`. The current `require` returns a module object containing the default export, which is unsuitable as the router middleware.
3. Decide whether local `.env` loading is needed. The new `dotenv` import fails because it is not installed. Existing VS Code launch settings and ECS environment variables can supply configuration. If you choose dotenv, add it as a production dependency and load configuration before importing modules that read environment variables at module initialization (auth and data modules).
4. Temporarily remove or comment out the mounts/imports for copied and missing routers. `signup`, `fileRoutes`, `productRoutes`, `orderRoutes`, `paymentRoutes`, `stripeRoutes` and `stripeWebhookRoutes` are missing. `users.js` and `chat.js` have unresolved dependencies. The user router is mounted twice.
5. Keep `GET /health` public and all error-handling middleware at the bottom. Fix the typo `/api/vi/tests` if the test endpoint is needed. Keep the HTTP server if you intend to use Socket.IO later, otherwise the original `app.listen` arrangement is sufficient.
6. Resolve the tasks URL mismatch. Git history shows the original mount was `/tasks`, which Next.js and the ALB still expect. Restore `app.use("/tasks", auth, taskRoutes)` for the quickest working baseline. If you choose the new backend versioned prefix, use the migration below.
7. Run these commands from `backend/`.

```powershell
npm ci
npm run build
npm test
npm run dev
```

Check `http://localhost:3000/health` for HTTP 200 and `{"status":"Healthy"}`. This endpoint confirms HTTP reachability only. Check an authenticated task request to confirm Cognito and DynamoDB connectivity. The existing backend test covers only health.

**Verified during review:** `node_modules/.bin/tsc.cmd --noEmit --pretty false` fails on default imports (missing `esModuleInterop`), missing `dotenv` and implicit request/response parameter types. This was a non-emitting type check. The runtime and deployment have not been tested.

## 4. Step 2 — Decide on consistent route paths

I recommend `/api/v1` for the expanding Express API, with plural resource names such as `/api/v1/products`. Keep Next.js browser API endpoints under `/api/`.

| Operation | Browser calls Next.js | Next.js calls Express |
|---|---|---|
| Tasks | `/api/tasks` | `/api/v1/tasks` |
| Task by ID | `/api/tasks/123` | `/api/v1/tasks/123` |
| Products | `/api/products` | `/api/v1/products` |
| Product by ID | `/api/products/123` | `/api/v1/products/123` |
| My profile | `/api/users/me` | `/api/v1/users/me` |
| Sign-in | `/api/auth/signin` | Next.js calls Cognito directly |
| Health | `/api/health` | Frontend health handler; Express separately serves `/health` |

If you adopt this naming, update all three task consumers together: `frontend/app/api/tasks/route.ts`, `frontend/app/api/tasks/[id]/route.ts`, and `frontend/app/page.tsx`. Their calls to `/tasks` must change to `/api/v1/tasks`. The TaskBoard browser calls can stay at `/api/tasks`.

The API hostname rule in `infra/alb.tf` already forwards all paths to Express; Cloud Map also goes directly to Express. The shared-host path rule currently forwards `/health`, `/tasks`, `/tasks/*` only. If direct versioned backend requests must work on the shared app hostname, update that rule to cover the reserved `/api/v1` and `/api/v1/*` paths while keeping `/api/tasks`, `/api/auth/*`, and `/api/health` routed to Next.js. Retain the old task mount during a staged rollout if existing callers still need it. Keep `/health` available for ECS health checks.

## 5. Step 3 — Organize the backend as you grow

The following is a suggested target layout. Create each file only when its feature is implemented.

```text
backend/src/
  app.ts
  database/dynamoClient.ts       # optional shared SDK v3 client
  models/
    task.ts
    product.ts
    user.ts
    order.ts
  data/
    tasks.ts
    products.ts
    users.ts
    orders.ts
  routes/
    taskRoutes.ts
    productRoutes.ts
    userRoutes.ts
    orderRoutes.ts
  middleware/
    auth.ts
    validate.ts
    asyncHandler.ts
    errorHandler.ts
    logger.ts
```

Move the unrelated interfaces currently in `models/task.ts` into their own model files as each feature is developed. A TypeScript interface defines the shape for the compiler; it does not create a DynamoDB table or validate incoming JSON. Add a service module only when business rules span multiple data operations (for example checkout).

## 6. Step 4 — Implement your first new resource, Products

Products is an example that matches your copied routes and existing model. Start with private user-owned products to reuse the task pattern. If your actual goal is a public marketplace, define public listing and seller access separately before selecting keys and indexes.

1. **Define the API contract.** Decide fields, ownership, required values, list filters, and response format. Use a Product model with `id`, `userId`, `name`, `description`, `price` and `createdAt`. Choose integer minor currency units or explicitly define another price representation. Create `src/models/product.ts`.
2. **Provision storage.** Add a DynamoDB table in `infra/database.tf` (or `products.tf`) with `userId` as partition key and `productId` as sort key for owner-specific queries. Use Terraform's environment-based naming pattern. Add the table ARN to `local.dynamodb_table_arns` in `infra/iam.tf` and add `PRODUCTS_TABLE` to the backend environment map in `infra/ecs_backend.tf`. Add the environment variable name to `backend/.env.example` and actual local launch configuration. Apply only to the intended development environment after reviewing the Terraform plan.
3. **Implement persistence.** Create `src/data/products.ts`. Import the shared v3 document client if you have extracted it. Implement `listProducts`, `getProduct`, `createProduct`, `updateProduct`, `deleteProduct`. Map `productId` to `id`, derive ownership from verified `req.user.id` and generate IDs server-side. Use conditional writes for updates and deletes to handle records removed concurrently. Follow DynamoDB query continuation keys for complete pagination. A global product catalog will need its own access-pattern design.
4. **Validate HTTP input.** Add product-specific validation in `middleware/validate.ts` or a separate product validator. Validate types, required fields and price ranges. Derive owner and timestamps on the server. Limit allowed update fields.
5. **Create `src/routes/productRoutes.ts`.** Use `Router()`, `AuthenticatedRequest`, `asyncHandler`, validation and data functions as in `taskRoutes.ts`. Suggested endpoints:

| Method | Router-relative path | Expected result |
|---|---|---|
| GET | `/` | 200 with list or paginated result |
| POST | `/` | 201 with created product |
| GET | `/:id` | 200 or 404 |
| PATCH | `/:id` | 200 or 404; 400 on invalid input |
| DELETE | `/:id` | 204 or 404 |

6. **Register the finished router** in `app.ts`, before `notFound` and `errorHandler`. Example only:

```ts
import productRoutes from "./routes/productRoutes";
// After common middleware and health route
app.use("/api/v1/products", auth, productRoutes);
```

7. **Test in isolation.** Run backend build and tests. Verify each method with a valid Cognito token, an absent token (401 when configured), invalid or expired token (403 in current middleware), invalid input (400), unknown IDs (404), and a second user trying to access another user's product. Confirm persistence after a backend restart.

Existing task improvements worth incorporating when using the pattern include handling DynamoDB query pagination, using conditional updates to avoid recreating deleted records, constraining page/limit to integers, and adding tests for ownership and input validation. The current tasks list filters and slices results in memory and only reads the first DynamoDB query response.

## 7. Step 5 — Review and migrate each copied route

| Route / feature | Current state | Work needed before mounting |
|---|---|---|
| `users.js` | Firebase middleware, SDK v2, old `dp-dev-users` and `dp-dev-products` defaults; reads and patches URL-supplied user IDs. | Create `userRoutes.ts` with Cognito auth and `GET /me`, `PATCH /me`. Use Cognito subject for ownership. Add profile storage only if you need extra application fields. Use product data access for a user's listings. Migrate bids only if that feature is needed. |
| `blogs.js` | Unmounted, expects MongoDB; `db` is undefined, deletes from undefined `products`, category handler can leave requests unanswered. | Create a blog model, choose DynamoDB keys and indexes based on desired listing/search patterns, implement data module, validate fields, enforce author ownership and implement every response path. Install no MongoDB dependencies unless you actually select MongoDB. |
| `file.js` | SDK v2 S3 signer, arbitrary filename/type, fixed region, credentials from environment; `fileRoutes` mount refers to a different missing file. | Create `fileRoutes.ts` using `@aws-sdk/client-s3` and `@aws-sdk/s3-request-presigner`. Add bucket configuration and restricted ECS role permission. Authenticate the signer, generate a unique user-scoped object key, constrain file metadata, configure bucket CORS for direct browser uploads, and use short-lived signed URLs. The UI uploads separately to the signed URL. |
| `chat.js` | Socket.IO dependency missing; unused DynamoDB import; messages and connections in memory; identity trusts user query and token presence. | Add Socket.IO backend and client dependencies when ready. Attach once to the HTTP server, verify the Cognito token on connection and use verified identity for every conversation. Define persistent conversation keys and membership checks. Add cross-instance message delivery if multiple ECS tasks serve chat. |
| `signup` | Missing Express router. Existing sign-up and confirmation handlers are in Next.js. | Reuse `frontend/app/api/auth/signup` and `confirm`. Add a protected profile-creation flow if the application needs profile attributes; Cognito already handles passwords. |
| `productRoutes` | Missing implementation. | Follow section 6. |
| `orderRoutes` | Missing implementation. | Build after products. Store owner and immutable price snapshots, validate quantities, calculate totals on the backend, define order state transitions and handle repeated requests. Add table/config/IAM when persistence is needed. |
| `paymentRoutes`, `stripeRoutes`, `stripeWebhookRoutes` | Missing implementation. | Design payment flow after orders. Add a payment provider SDK, secrets via backend secret configuration, server-calculated amounts, and protected payment initiation. Webhook needs provider signature verification on raw request body before JSON parsing, event deduplication and verified state transitions. Browser must not determine payment success by itself. |

For user data, avoid copying the `password` property from the starter User/Signup interfaces into DynamoDB. Your authentication layer is Cognito. Store application profile details linked by its `sub`.

Chat and direct file upload are different request flows from your ordinary JSON CRUD proxy. For chat, configure a WebSocket-compatible path through the backend API hostname/ALB and a client connection strategy. For upload, obtain a signed URL through your authenticated JSON proxy then send file bytes to the storage endpoint using that URL. Keep the existing proxy for ordinary JSON APIs.

## 8. Step 6 — Connect the frontend

The existing frontend uses the Next.js 14 App Router. Its first page is server-rendered, and `TaskBoard.tsx` is a client component that performs CRUD through same-origin API endpoints.

| Current file | What it does |
|---|---|
| `frontend/app/page.tsx` | Reads the cookie, loads initial task data server-side, displays AuthWrapper and TaskBoard. |
| `frontend/components/TaskBoard.tsx` | Fetches, filters, creates, edits, toggles, deletes tasks and updates React state. |
| `frontend/app/api/tasks/route.ts` | GET list and POST create proxy. |
| `frontend/app/api/tasks/[id]/route.ts` | GET, PUT, PATCH and DELETE proxy for individual tasks. |
| `frontend/lib/backend.ts` | Shared backend URL, bearer token forwarding, JSON response/status forwarding, handling of 204 and 502. |
| `frontend/lib/types.ts` | Task response and paginated list interfaces. |
| `frontend/components/AuthForm.tsx`, `AuthWrapper.tsx` | Sign-in, sign-up, confirmation, sign-out and authenticated view. |
| `frontend/lib/cognito.ts`, `frontend/app/api/auth/*` | Cognito configuration and server-side authentication handlers. |

Once the products API works, follow these steps.

1. Add `Product` and `PaginatedProducts` types in `frontend/lib/types.ts` (or a dedicated feature type file). Match the backend JSON shape.
2. Create `frontend/app/api/products/route.ts` with GET and POST. Reuse the `proxy` helper and pass the query string/body through. Example for the versioned Express path:

```ts
import { NextRequest } from "next/server";
import { proxy } from "@/lib/backend";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  return proxy(`/api/v1/products${req.nextUrl.search}`);
}

export async function POST(req: NextRequest) {
  return proxy("/api/v1/products", {
    method: "POST",
    body: await req.text(),
  });
}
```

3. Create `frontend/app/api/products/[id]/route.ts` using the task ID proxy as the template. Export GET, PATCH and DELETE (and PUT if implemented on the backend), encode the path parameter with `encodeURIComponent`, and forward the method/body. Next.js 14 uses the current synchronous `params` object pattern in this project.
4. Create `frontend/app/products/page.tsx` for product listings. Use the existing server-side `backendFetch` helper to load initial data and the AuthWrapper to display the authenticated feature. Add a link from the home page to `/products`.
5. Create `frontend/components/ProductBoard.tsx` as a client component. Follow TaskBoard's state, loading, error and CRUD handling patterns. Use `fetch("/api/products")` and `fetch("/api/products/" + id)` with encoded IDs. Provide input controls for the defined product fields.
6. If you expand to other features, repeat these steps with `app/api/users`, `app/api/orders`, `app/orders/page.tsx` and their components once the corresponding backend contracts exist. A backend-only endpoint does not need a React page or a Next.js proxy unless the frontend uses it.
7. Check the frontend in `frontend/`.

```powershell
npm ci
npm test
npm run build
npm run dev
```

The local frontend is on `http://localhost:4306` and the backend is on port `3000`. Set the frontend's `BACKEND_URL` to `http://localhost:3000` for host-run development. When using VS Code F5, check the launch configuration for both applications. Test request forwarding in the browser's Network tab and check Express logs for the equivalent versioned path.

### Authentication considerations when adding features

Sign-in obtains a Cognito ID token and places it in the HttpOnly `tasks_id_token` cookie. The Next.js server reads the cookie to construct the backend Bearer header. Keep this flow for the new protected endpoints. The existing frontend page and `/api/auth/me` decode the token payload for UI purposes without verifying its signature; use verified backend identity for authorization and protected data. Review the backend token verification to ensure the expected pool, client and ID-token type are enforced before adding orders or payments. Check origin/cookie protections for state-changing frontend endpoints.

## 9. Step 7 — Verify locally and deploy in order

| Check | Expected outcome |
|---|---|
| `GET /health` on port 3000 | 200, backend starts successfully. |
| Frontend `/api/health` | Frontend health handler responds. |
| Sign-up, confirm, sign-in | Existing Cognito workflow continues. |
| Task list/create/update/delete | Existing task behavior continues after URL migration. |
| Product CRUD through frontend | Browser proxy and backend return matching data and statuses. |
| Two distinct Cognito accounts | Private records are accessible only to their owners. |
| Restart the backend | Records persist in DynamoDB. |
| Invalid requests | Validation and errors return expected statuses. |
| Backend and frontend build and tests | Both applications compile and existing tests pass. |
| Terraform plan | Only intended development resources, environment and permission changes. |
| Docker build | TypeScript code is compiled into dist; containers start with required dependencies. |
| ECS deployment | Images, table names, role permissions, Cognito settings, API hostname/Cloud Map routing and health checks all align. |

Deploy infrastructure needed for the new data resources before deploying code that depends on them. Review your existing `infra/README.md` and `scripts/` deployment workflow. If changing the task route prefix, deploy compatibility support first or release both services together so the frontend can continue calling the backend. Verify with a test user in Floci or a dedicated AWS test environment before updating production.

## 10. Suggested implementation order

- [ ] Fix the backend build and restore the original working tasks flow.
- [ ] Choose your `/api/v1` path convention and migrate task consumers together.
- [ ] Extract the shared SDK v3 client under `src/database` when implementing a second entity.
- [ ] Build one new complete resource (products is the example), including table, IAM, model, data, validation and router.
- [ ] Add Next.js API proxies, page, client component and tests for that resource.
- [ ] Add user profile and any required blog/file functionality.
- [ ] Add orders, then payment integration if required.
- [ ] Add chat when its real-time design and persistence are decided.
- [ ] Verify and deploy each complete feature before starting the next one.

The source review was performed against your current working tree, including the copied files and edits to `app.ts`, `task.ts` and `tsconfig.json`. All implementation steps and snippets are for you to perform. The only deliverable created by this review is this planning document.

## Step 5 implementation review

| Feature (original order) | Review result | Next action |
|---|---|---|
| Users | `GET /api/v1/users/me` returns the verified Cognito subject and email. | Add a profile table and PATCH only when application-specific fields are defined. |
| Blogs | Migrated to SDK v3 and registered as `/api/v1/blogs`. Uses private owner-scoped records, title/content validation, category, summary, query search and date sorting. | Provision the `blogs` table and test authenticated CRUD. Define a public publishing/index design if needed. |
| Files | The copied draft still uses SDK v2 and an undefined configuration object. It is retained under `backend/drafts/fileRoute.ts.txt`. | Install the SDK v3 S3 client and presigner, create bucket/configuration/IAM and test authenticated upload signing. |
| Chat | The draft still trusts identity from socket query parameters and stores messages in memory. Socket.IO packages and a persistent chat table are absent. It is retained under `backend/drafts/chatRoute.ts.txt`. | Implement verified socket handshake, persistent conversation storage and delivery across instances before mounting. |
| Signup | Next.js Cognito signup and confirmation are already present. | No additional Express signup router is required for basic authentication. |
| Products | Protected SDK v3 CRUD, model, validator, data module and Terraform resources are complete in source. | Provision the products table and verify with a real test user. |
| Orders | Implemented protected list, get, create and cancel endpoints, matched to the order model and Terraform table. Uses owner-scoped products, minor currency units, immutable price snapshots and conditional writes. | Provision the orders table and verify authenticated requests. When a marketplace is required, define its public catalog and seller access first. |
| Payments | Model definitions exist; the Stripe SDK, payment flow and webhook handler are absent. | Choose currency and payment contract, add provider SDK and secrets, verify webhook signatures and idempotent order transitions. |

Blog and order APIs follow the `/api/v1` convention. Blog GET accepts `q`, `category`, `sortDate`, `page`, and `limit`. Blog POST accepts `title`, `content`, optional `category`, and optional `summary`. The legacy MongoDB endpoint shapes were replaced by this consistent private CRUD contract because they were never registered in this project.

Order POST accepts `productId` and positive integer `quantity` with an `Idempotency-Key` header (generate a unique value for each intended order, and reuse it for retries). The server computes `unitPrice` and `totalPrice` from the saved product. `POST /api/v1/orders/:id/cancel` cancels a pending order. The current model represents private user-owned products and pending/cancelled orders. Payment integration will need additional authenticated state transitions.

The infrastructure definitions and local environment variables include `BLOGS_TABLE` and `ORDERS_TABLE`. Apply Terraform to the intended development environment before live testing. The review does not provision cloud resources.
