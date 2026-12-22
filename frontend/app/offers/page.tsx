import PrivateFeature from "@/components/PrivateFeature";
import OfferBoard from "@/components/OfferBoard";
import { getCurrentUser } from "@/lib/backend";
/** Require a verified session before mounting negotiation controls. */
export default async function OffersPage() { const user = await getCurrentUser(); return <PrivateFeature title="My offers">{user && <OfferBoard userId={user.id} />}</PrivateFeature>; }

/**
 * OffersPage - Authenticated offer negotiation page.
 *
 * Resolves user on server and passes userId to OfferBoard.
 * Security: offer API verifies participant identity.
 * /offers -> PrivateFeature -> OfferBoard (userId)
 *   `-- GET/POST /api/offers and action endpoints
 */
