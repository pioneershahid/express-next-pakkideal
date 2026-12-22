import { redirect } from "next/navigation";

/** Render the profile/home route using its feature component. The page supplies the feature?s initial view. */
export default function ProfileHome() {
  redirect("/profile");
}

/**
 * ProfileHome - Legacy account route redirects to the current account page.
 *
 * RootLayout -> /profile/home -> redirect /profile
 */
