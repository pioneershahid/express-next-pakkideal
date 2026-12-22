import FeaturePage from "@/components/FeaturePage";

/** Render the user-center/privacy route using its feature component. The page supplies the feature?s initial view. */
export default function PrivacyPage() {
  return <FeaturePage title="Privacy"><p>The marketplace privacy policy will be published before launch.</p></FeaturePage>;
}

/**
 * PrivacyPage - Displays the pending privacy policy notice.
 *
 * /user-center/privacy -> FeaturePage (title, notice) -> /
 */
