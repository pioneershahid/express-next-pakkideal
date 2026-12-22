import FeaturePage from "@/components/FeaturePage";

/** Render the user-center/t&c route using its feature component. The page supplies the feature?s initial view. */
export default function TermsPage() {
  return <FeaturePage title="Terms and conditions"><p>The marketplace terms will be published before launch.</p></FeaturePage>;
}

/**
 * TermsPage - Displays the pending terms and conditions notice.
 *
 * /user-center/t&c -> FeaturePage (title, notice) -> /
 */
