# Express + Next.js Tasks App

Next.js browser ke liye UI aur API routes deta hai. Express task logic chalata hai, Cognito sign-in verify karta hai aur DynamoDB tasks store karta hai.

- [Architecture diagram](architecture.svg) aur [design decisions](Design%20decision.md)
- [AWS deployment](infra/README.md#aws-terraform-deployment) aur [Floci deployment](infra/README.md#floci-deployment)
- [AWS aur Floci troubleshooting](infra/troubleshooting.md), including [stale Floci task counter](infra/troubleshooting.md#stale-floci-task-counter)

<a id="local-development"></a>

## Local development

1. `backend/` aur `frontend/` dono mein `npm ci` chalayein.
2. Runtime settings ke liye [backend/.env.example](backend/.env.example) aur [frontend/.env.example](frontend/.env.example) use karein. Dono apps mein environment ke Cognito pool aur client IDs set karein. Express mein `TASKS_TABLE` set karein. Floci ke liye reachable `AWS_ENDPOINT` use karein aur `AWS_REGION` ko resources ki region se match karein.
3. VS Code mein **Full stack (F5)** launch karein. Agar host ya pool change hua hai to [launch settings](.vscode/launch.json) mein env overrides check karein. Frontend `http://localhost:4306` par aur Express `http://localhost:3000` par chalta hai. Host-run Next.js ke liye `BACKEND_URL=http://localhost:3000` use karein.

Terraform se Cognito IDs lene ke liye active environment ki state se `terraform output -raw cognito_user_pool_id` aur `terraform output -raw cognito_client_id` chalayein. Local env badalne par processes restart karke dobara sign in karein.

<a id="request-flow"></a>

## Sign-in aur task request ka flow

1. Browser credentials Next.js ke `POST /api/auth/signin` par bhejta hai.
2. Next.js Cognito se sign-in karta hai aur ID token `tasks_id_token` naam ki `HttpOnly` cookie mein set karta hai. Browser cookie bhejta hai aur client-side JavaScript usay read nahi kar sakti.
3. Browser Next.js ke `GET /api/tasks` ya `POST /api/tasks` ko call karta hai. Kisi ek task ke liye `/api/tasks/[id]` ka route use hota hai.
4. `frontend/lib/backend.ts` cookie se token parhta hai aur Express ko HTTP `Authorization: Bearer ...` header ke saath call karta hai.
5. Express Cognito JWKS se JWT ki signature, issuer aur audience verify karta hai. Phir route user ke tasks par kaam karta hai aur DynamoDB se read ya write karta hai.

Debugging ke liye [sign-in handler](frontend/app/api/auth/signin/route.ts), [Next.js proxy](frontend/lib/backend.ts), [Express auth middleware](backend/src/middleware/auth.ts) aur [task routes](backend/src/routes/taskRoutes.ts) se shuru karein.

### Floci ka example login

Local Floci demo user ka email `test@example.com` aur sample password `Passw0rd!123` hai.

Agar demo user maujood hai aur password reset karna ho, Bash mein `ENDPOINT` ko Floci URL aur `POOL` ko local Cognito user pool ID par set karke yeh command chalayein.

```bash
aws --endpoint-url "$ENDPOINT" --region us-east-1 cognito-idp admin-set-user-password \
  --user-pool-id "$POOL" --username test@example.com \
  --password 'Passw0rd!123' --permanent
```

<a id="tests"></a>

## Tests

`backend/` aur `frontend/` dono mein `npm ci` ke baad `npm test` chalayein. Backend ke [app.test.ts](backend/src/app.test.ts) aur frontend ke [AuthForm.test.tsx](frontend/components/AuthForm.test.tsx) se shuru karein. Live sign-in, routing aur task creation Floci ya dedicated AWS test deployment par verify karein.
