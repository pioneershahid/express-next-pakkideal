import { redirect } from "next/navigation";

/** Preserve the original bid URL by forwarding it to the implemented negotiation workspace. */
export default function BidsPage() {
  redirect("/offers");
}

/**
 * BidsPage - Legacy bid route redirects to offers.
 *
 * RootLayout -> /profile/bid -> redirect /offers
 */
