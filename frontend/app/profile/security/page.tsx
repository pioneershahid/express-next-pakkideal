import FeaturePage from "@/components/FeaturePage";

/** Render the profile/security route using its feature component. The page supplies the feature?s initial view. */
export default function SecurityPage() {
  return <FeaturePage title="Security"><p>Account security settings will be connected to Cognito in a later step.</p></FeaturePage>;
}
