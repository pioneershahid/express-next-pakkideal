import PrivateFeature from "@/components/PrivateFeature";
import OfferBoard from "@/components/OfferBoard";
import { getCurrentUser } from "@/lib/backend";
/** Require a verified session before mounting negotiation controls. */
export default async function OffersPage() { const user = await getCurrentUser(); return <PrivateFeature title="My offers">{user && <OfferBoard userId={user.id} />}</PrivateFeature>; }
