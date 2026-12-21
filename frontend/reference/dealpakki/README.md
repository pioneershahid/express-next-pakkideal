# DealPakki migration reference

This directory preserves source from the original DealPakki reference marketplace for studying its layout, UI and feature migration into PakkiDeal. The active application lives in `frontend/app`, `frontend/components` and `frontend/lib`.

## Reference and active implementation

The reference retains its historical app route, component and context structure. Some files depend on Firebase, Redux, old API paths or incomplete types. The current marketplace uses Next.js App Router, React, TypeScript, Tailwind CSS v4, Cognito authentication and the Express backend. The reference directory is excluded from active TypeScript checking in [tsconfig.json](../../tsconfig.json) and from the frontend Docker build context in [.dockerignore](../../.dockerignore).

Use the following mapping to trace features that have been adapted or replaced in the live application. The mapping reflects feature responsibilities, since some current components combine or split several historical components.

| Reference area | Active implementation | Current behavior |
|---|---|---|
| `components/Navbar`, `HeroSection`, `BrowseCategories` | [Navbar](../../components/Navbar/index.tsx), [HeroSection](../../components/HeroSection/index.tsx), [BrowseCategories](../../components/BrowseCategories/index.tsx) | Responsive storefront and shareable category/search navigation |
| `components/ProductListings` | [Catalogue](../../components/ProductListings/Catalogue.tsx), [ListingCard](../../components/ProductListings/ListingCard.tsx) | Live public catalogue, filtering, sorting and cursor pagination |
| `app/product/[id]`, `components/ProductPage` | [Public listing page](../../app/listings/%5BsellerId%5D/%5Bid%5D/page.tsx), [ListingGallery](../../components/ProductListings/ListingGallery.tsx), [ListingActions](../../components/ProductListings/ListingActions.tsx) | Public detail, listing photos, seller reviews and buyer actions |
| `components/NavBar-Overlays`, `dropzone-uploader` | [ProductForm](../../components/ProductPage/ProductForm.tsx), [UploadPicker](../../components/UploadPicker.tsx) | Seller-managed listings and signed file uploads |
| `components/LoginComponent`, `context/auth` | [AuthForm](../../components/LoginComponent/AuthForm.tsx), [AuthWrapper](../../components/LoginComponent/AuthWrapper.tsx), [Cognito client](../../lib/cognito.ts) | Cognito sign-in, registration, recovery and verified session |
| `components/ProfilePage`, `components/UserCenter` | [AccountActivity](../../components/AccountActivity.tsx), [ProfileEditor](../../components/ProfileEditor.tsx), [ProductBoard](../../components/ProductListings/ProductBoard.tsx) | Account dashboard, profile editing, listing management and blocked accounts |
| Profile bid pages | [OfferBoard](../../components/OfferBoard.tsx), [Offers page](../../app/offers/page.tsx) | Offer negotiation, offline completion, shipment details, reviews and disputes |
| `app/chat` | [ChatBoard](../../components/ChatContainer/ChatBoard.tsx) | Authenticated Socket.IO connection and paginated persisted message history |
| `app/user-center`, `components/Footer` | [User-center pages](../../app/user-center), [Footer](../../components/Footer/index.tsx) | Shared navigation and policy pages |

## Studying the migration

1. Compare a historical feature with its active page and components using the table above.
2. Follow the active component to [client-api.ts](../../lib/client-api.ts), the corresponding [Next.js API handler](../../app/api) and [backend proxy](../../lib/backend.ts).
3. Follow the versioned Express route into [backend routes](../../../backend/src/routes) and its data module. Authenticated writes use the verified Cognito session and Express authorization.
4. When adapting historical code, check imports, route parameters, data types and API contracts against the live implementation. Use the existing active components and API helpers for new work.
5. Run `npm test` and `npm run build` in the frontend package when changing live code. Run the backend checks as well when API contracts change.

The original reference files are retained for comparison. Current functionality also includes favourites, moderation and supporting learning features. Payment integration is planned separately.

See the [project README](../../../README.md) for active development and deployment instructions.
