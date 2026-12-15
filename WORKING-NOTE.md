# Working note · Next.js aur React portfolio project

## Agli update ka idea

**Project marketplace** banayein jahan visitors example projects browse kar sakein aur signed-in users apne tasks manage karein. Pehli update mein fictional listings use karein, jaise portfolio website, inventory tracker aur café menu. Har card mein title, category aur short description rakhein. Fixed sample data se UI aur tests ko dobara verify karna aasaan hoga.

Abhi [`/`](frontend/app/page.tsx) sign-in aur task board dono handle karta hai. Agli update mein App Router ke zariye teen routes try karein.

| Route | Kya dikhega | Acceptance check |
| --- | --- | --- |
| `/` | Public homepage with project cards and a top-right **Sign In** link | Signed-out visitor projects browse kar sake aur mobile par header aur cards fit hon. |
| `/login` | Existing [AuthForm](frontend/components/AuthForm.tsx) with sign-in, sign-up and verification | Successful sign-in ke baad `/dashboard` khule. Galat credentials par form error dikhaye. |
| `/dashboard` | Private task board with account email and **Sign Out** | Signed-out visitor direct URL se aaye to `/login` par jaye. Signed-in user ko apne tasks dikhein. Sign-out ke baad `/` khule aur dashboard dobara sign-in maange. |

Signed-in visitor ke liye homepage par **Dashboard** link dikhayein. Next.js server par dashboard access check karein aur Express ki JWT verification aur user isolation ko reuse karein. Cart, checkout, payments aur seller tools future ideas hain.

### Kis order mein banayein

1. **Public homepage.** `app/layout.tsx` aur `app/page.tsx` ka role samjhein. Typed sample data ko React props se reusable project cards mein render karein. Browser mein desktop aur mobile layout check karein.
2. **Login route.** Existing form ko reuse karein. Form state aur submit handler client par kaise chalte hain, phir successful response ke baad navigation kaise hoti hai, trace karein.
3. **Private dashboard.** Cookie, server redirect aur task fetch trace karein. Signed-out, signed-in aur sign-out flows browser se check karein. Do test accounts se task isolation verify karein.
4. **Portfolio walkthrough.** README mein homepage aur dashboard ke screenshots, local run instructions aur short architecture explanation add karein. Demo mein browse → sign in → task create → reload → sign out dikhayein. Ek short note mein explain karein ke data fetching server par aur form interaction client par kyun rakhi.

## Next.js aur Express seekhne ka agla plan

Har exercise mein pehle expected result likhenge, phir ek ya do files mein chhoti change karenge aur browser, curl ya test se usay verify karenge. Search aur status filtering, CRUD, Cognito aur DynamoDB already maujood hain. Pehle un ka flow samajhna hai, phir naya feature add karna hai.

| Qadam | Kya seekhna hai | Kahan se shuru karein | Chhoti exercise |
| --- | --- | --- | --- |
| 1 | Next.js page, server component aur client state | [page.tsx](frontend/app/page.tsx), [TaskBoard.tsx](frontend/components/TaskBoard.tsx) | Empty list aur search se zero results ke liye alag message dikhayein. |
| 2 | Route handlers, Express routing aur HTTP status | [Next.js tasks route](frontend/app/api/tasks/route.ts), [backend.ts](frontend/lib/backend.ts), [app.ts](backend/src/app.ts), [taskRoutes.ts](backend/src/routes/taskRoutes.ts) | GET aur POST ko Next.js se Express tak breakpoint ke saath trace karein. `201`, `400` aur `401` responses samjhein. |
| 3 | Validation aur backend tests | [validate.ts](backend/src/middleware/validate.ts), [taskRoutes.ts](backend/src/routes/taskRoutes.ts), [app.test.ts](backend/src/app.test.ts) | Whitespace-only task name ke liye pehle test likhein. Phir dekhein current validation kya karti hai aur zaroorat par chhoti change karein. |
| 4 | TypeScript model aur DynamoDB se poora feature | [Backend Task model](backend/src/models/task.ts), [tasks.ts](backend/src/data/tasks.ts), [frontend types](frontend/lib/types.ts), [TaskBoard.tsx](frontend/components/TaskBoard.tsx) | Optional due date add karne ki planning karein. Purane tasks load hon aur nayi date create, edit aur reload ke baad dikhe. |
| 5 | Sign-in, cookies aur user isolation | [Sign-in route](frontend/app/api/auth/signin/route.ts), [auth.ts](backend/src/middleware/auth.ts), [tasks.ts](backend/src/data/tasks.ts) | Do test users se verify karein ke har user ko apne tasks milte hain. |
| 6 | Integration test aur deploy | [AWS deployment](infra/README.md#aws-terraform-deployment), [local deploy script](scripts/deploy-local.sh) | Local checks ke baad app ko Floci mein run karein aur ek feature browser se verify karein. |

Pehle qadam 1 current app par karein. Phir homepage update shuru karein aur login aur dashboard ke waqt qadam 5 use karein. Due date ko baad ki exercise ke liye rakhein.

Har session mein pehle flow aur acceptance check discuss karein. Phir file aur function ka clue le kar implementation khud karein. Apni change share karne ke baad review aur verification par baat karein.

Agli baat-cheet mein is prompt se shuru karein.

> Mujhe `frontend/app/page.tsx` aur `frontend/components/TaskBoard.tsx` ka flow samjhao. Phir empty-state exercise ka acceptance check, file aur function batao. Pehle clue do, taake implementation main khud karun.
