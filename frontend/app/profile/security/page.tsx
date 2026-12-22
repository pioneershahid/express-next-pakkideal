import FeaturePage from "@/components/FeaturePage";
import ResetPassword from "@/components/LoginComponent/ResetPassword";
/** Make password recovery available to signed-out and signed-in accounts. */
export default function SecurityPage() { return <FeaturePage title="Account recovery"><ResetPassword /></FeaturePage>; }

/**
 * SecurityPage - Public account recovery page.
 *
 * /profile/security -> FeaturePage -> ResetPassword
 *   `-- POST /api/auth/reset; link -> /profile
 */
