# PakkiDeal — Express and Next.js marketplace

PakkiDeal is a full-stack marketplace built from the original Express and Next.js Tasks App. It supports public listing discovery, seller-managed listings, buyer/seller offers and negotiation, private messaging, reviews and moderation. The original task, blog, order and file-management features remain available as learning and development tools.

## Features

| Area | Features | Entry point |
|---|---|---|
| Public storefront | Search, categories, price and condition filters, sorting, paginated results, listing galleries and seller reviews | `/`, `/search`, `/listings/[sellerId]/[id]` |
| Seller workspace | Draft and publish listings, manage photos, profile and activity | `/profile`, `/products` |
| Buyer workspace | Favourites, offers, counteroffers, deal completion and shipment details | `/favourites`, `/offers` |
| Messaging | Private conversations, persisted history, live Socket.IO messaging and account blocking | `/chat` |
| Account and moderation | Cognito registration, sign-in, password recovery, profiles, reports and group-protected moderation | `/profile`, `/admin` |
| Learning features | Task CRUD, blogs, private orders and file uploads | `/tasks`, `/blogs`, `/orders`, `/files` |

The marketplace supports offline deal confirmation. Stripe Connect test-mode payment integration is planned.

## Technology and architecture

- **Frontend:** Next.js App Router, React, TypeScript, Tailwind CSS v4 and Lucide icons.
- **Backend:** Express, TypeScript, Socket.IO and AWS SDK for JavaScript v3.
- **AWS services:** Cognito for authentication, DynamoDB for application data, S3 for private media, ECS Fargate and ECR for containers, CloudWatch for logs, Route 53 and ACM for domain and TLS configuration, and an Application Load Balancer for ingress.
- **Infrastructure:** Terraform, with AWS and local Floci configurations. Cloud Map provides optional private backend DNS discovery.
- **Validation:** Vitest, Supertest, React Testing Library and GitHub Actions.

```mermaid
flowchart LR
    Browser -->|HTTPS| ALB[Application Load Balancer]
    ALB -->|Website and Next API routes| FE[Next.js :4306]
    ALB -->|API hostname and versioned API paths| BE[Express :3000]
    FE -->|Default AWS HTTPS| ALB
    FE -->|Optional Cloud Map HTTP| BE
    FE --> Cognito
    BE --> Cognito
    BE --> DynamoDB[(DynamoDB)]
    BE --> S3[(Private S3)]
```

Next.js acts as the storefront and backend for frontend (BFF). Its server-side API handlers forward authenticated requests to Express. Express owns business logic, input validation, authorization and persistence. Chat uses a direct credentialed WebSocket connection to Express through the ALB in deployed environments.

The frontend and backend ECS services use private subnets and separate task roles. The ALB terminates public TLS and forwards HTTP to the service target groups. By default, deployed Next.js uses the public API hostname as `BACKEND_URL`. Floci enables Cloud Map and uses `http://backend.tasks-dev.internal:3000` for internal requests.

| HTTPS request on the website hostname | Destination |
|---|---|
| `/tasks`, `/profile`, `/search` | Next.js page |
| `/api/tasks`, `/api/catalogue`, `/api/health` | Next.js API handler |
| `/health`, `/api/v1/*` (including `/api/v1/chat/socket.io`) | Express |

All requests to the configured API hostname reach Express, including the legacy `/tasks` API. See [ALB listener rules](infra/alb.tf) and [service discovery](infra/service_discovery.tf).

## Repository structure

```text
frontend/
  app/                      Pages, layouts and Next.js API handlers
  components/               Storefront, account and marketplace UI
  lib/                      API proxy, Cognito, types and request helpers
  public/                   Marketplace images
  reference/dealpakki/       Legacy reference components
backend/
  src/app.ts                 Express and Socket.IO entry point
  src/routes/                HTTP handlers and chat socket setup
  src/middleware/            Authentication, validation and error handling
  src/data/                  DynamoDB access and marketplace transactions
  src/models/                Domain models
infra/                       Terraform resources and reusable ECS module
scripts/                     Local infrastructure and image deployment scripts
.github/workflows/           Automated tests and builds
.vscode/                     Full-stack debugger configuration
```

<a id="local-development"></a>

## Local development

### Prerequisites

- Node.js 24 and npm, matching the CI workflow and Docker images.
- VS Code for the full-stack debugger.
- AWS CLI and valid credentials for the chosen environment.
- An existing Floci or AWS environment with Cognito, DynamoDB and S3. Terraform and Docker are needed when provisioning or deploying infrastructure and container images.

### Install dependencies and configure environment

From the repository root in PowerShell:

```powershell
npm --prefix backend ci
npm --prefix frontend ci
```

Copy the environment templates if the corresponding local files do not exist.

```powershell
Copy-Item backend/.env.example backend/.env
Copy-Item frontend/.env.example frontend/.env
```

Use [backend/.env.example](backend/.env.example) and [frontend/.env.example](frontend/.env.example) to configure the actual resources for your selected environment.

| Setting | Configuration |
|---|---|
| `COGNITO_USER_POOL_ID`, `COGNITO_CLIENT_ID`, `AWS_REGION` | Matching pool, app client and region in both applications |
| `AWS_ENDPOINT` | Reachable Floci API URL for local emulator use; omit for AWS |
| `COGNITO_ISSUER` | Optional backend override if the advertised token issuer differs from its network endpoint |
| `TASKS_TABLE`, `PRODUCTS_TABLE`, `MARKETPLACE_TABLE`, `BLOGS_TABLE`, `ORDERS_TABLE`, `CHAT_TABLE` | Backend DynamoDB table names |
| `UPLOADS_BUCKET` | Private S3 uploads bucket on backend |
| `BACKEND_URL` | `http://localhost:3000` for host-run Next.js |
| `APP_ORIGIN`, `CORS_ORIGIN`, `NEXT_PUBLIC_CHAT_ORIGIN` | `http://localhost:4306` for app and CORS origins, `http://localhost:3000` for the local direct chat connection |

Use the active Terraform environment's state to obtain the Cognito IDs with `terraform output -raw cognito_user_pool_id` and `terraform output -raw cognito_client_id` from `infra/`. The [VS Code launch configuration](.vscode/launch.json) uses the `floci` AWS profile. Configure that profile for emulator development or select the appropriate credentials for your environment. Restart both processes after changing their environment.

### Start the application

Open the repository in VS Code and select **Full stack (F5)**, or run these commands in separate terminals from the project root.

```powershell
npm --prefix backend run dev
npm --prefix frontend run dev
```

Open [http://localhost:4306](http://localhost:4306). The Express API listens on port 3000.

| Health check | Expected result |
|---|---|
| `http://localhost:4306/api/health` | Next.js HTTP 200 |
| `http://localhost:3000/health` | Express HTTP 200 |
| `http://localhost:4306/api/catalogue` | Public catalogue HTTP 200 with configured storage |
| `http://localhost:4306/api/tasks` | HTTP 401 before sign-in with configured Cognito |

<a id="request-flow"></a>

## Authentication and request flow

1. The browser sends credentials to Next.js `POST /api/auth/signin`.
2. Next.js signs in through Cognito and sets the ID token in the `tasks_id_token` HttpOnly cookie. The cookie uses `SameSite=Lax` and the Secure flag on HTTPS.
3. The browser calls a same-origin API handler, for example `GET /api/tasks` or `POST /api/tasks`.
4. The Next.js proxy reads the cookie on the server and forwards the request to Express `/api/v1/tasks` with an `Authorization: Bearer ...` header.
5. Express verifies the JWT signature, issuer, audience, token type and expiry using the Cognito public keys. Verified identity determines which user records can be accessed.
6. Route handlers validate input and use the DynamoDB data layer. The proxy preserves the upstream response status. Public catalogue reads are anonymous.

Trace the flow through the [sign-in handler](frontend/app/api/auth/signin/route.ts), [Next.js proxy](frontend/lib/backend.ts), [Express authentication middleware](backend/src/middleware/auth.ts) and [task routes](backend/src/routes/taskRoutes.ts). For marketplace transactions, see [marketplace routes](backend/src/routes/marketplaceRoutes.ts) and [marketplace data layer](backend/src/data/marketplace.ts).

### Floci demo login

Register and confirm a local test account using the app. If the existing Floci demo account `test@example.com` needs a password reset, set `ENDPOINT` and `POOL` to the emulator endpoint and local user pool ID in Bash, then run:

```bash
read -r -s -p 'New local demo password: ' DEMO_PASSWORD
aws --endpoint-url "$ENDPOINT" --region us-east-1 cognito-idp admin-set-user-password \
  --user-pool-id "$POOL" --username test@example.com \
  --password "$DEMO_PASSWORD" --permanent
unset DEMO_PASSWORD
```

## Deployment

- [AWS Terraform deployment](infra/README.md#aws-terraform-deployment) — provision the VPC, Cognito, application storage, public ALB, ECR and ECS services, then publish the Docker images.
- [Floci Terraform deployment](infra/README.md#floci-deployment) — provision the emulator stack with its separate state and environment settings.
- [Private backend routing](infra/README.md#private-backend-routing) — configure `BACKEND_URL` and optional Cloud Map private discovery.
- [AWS and Floci troubleshooting](infra/troubleshooting.md) — DNS, TLS, listener routing, service health, Cognito and database diagnostics.
- [Simplified architecture diagram](architecture.svg) — illustrates the Cloud Map backend connection.

To prepare a Floci infrastructure plan from Windows, run from the project root:

```powershell
.\scripts\deploy-local.ps1 -Endpoint http://192.168.1.33:4566
```

Review the plan, then follow the Floci deployment guide to apply and publish updated images. `scripts/deploy-images-local.ps1` publishes the application images and triggers ECS deployments using the active Floci Terraform outputs. AWS deployments use separate AWS state and credentials.

<a id="tests"></a>

## Tests and validation

From the repository root, after installing both packages:

```powershell
npm --prefix backend test
npm --prefix frontend test
npm --prefix backend run build
npm --prefix frontend run build
```

The [GitHub Actions workflow](.github/workflows/validate.yml) runs these checks for pushes and pull requests using Node.js 24.

| Test area | Source |
|---|---|
| Express requests, authentication and tasks | [app.test.ts](backend/src/app.test.ts) |
| Products and catalogue | [products.test.ts](backend/src/products.test.ts) |
| Offers, marketplace transactions and moderation | [marketplace.test.ts](backend/src/marketplace.test.ts) |
| File handling and live chat | [filesChat.test.ts](backend/src/filesChat.test.ts) |
| Frontend authentication | [AuthForm.test.tsx](frontend/components/LoginComponent/AuthForm.test.tsx) |
| Listing form and catalogue UI | [ProductForm.test.tsx](frontend/components/ProductPage/ProductForm.test.tsx), [Catalogue.test.tsx](frontend/components/ProductListings/Catalogue.test.tsx) |
| Frontend origin and emulator transfers | [request-origin.test.ts](frontend/lib/request-origin.test.ts), [emulator-file-transfer.test.ts](frontend/lib/emulator-file-transfer.test.ts) |

For deployment acceptance, verify public search, sign-in and task CRUD, draft-to-published listing visibility, multi-image upload, two-account offer negotiation and offline completion, persistent chat, and authorized moderation. Exercise Cognito recovery, shipment details, account rate limits and real storage transfers in a dedicated test environment. Payment integration remains a future exercise.
