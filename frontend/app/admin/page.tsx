import PrivateFeature from "@/components/PrivateFeature";
import ModerationBoard from "@/components/ModerationBoard";
/** Mount moderation under authentication; the API additionally verifies administrator membership. */
export default function AdminPage(){return <PrivateFeature title="Moderation"><ModerationBoard/></PrivateFeature>;}

/**
 * AdminPage - Review moderation reports.
 *
 * No props; delegates feature content to the authenticated layout.
 * Security: backend enforces moderator role.
 * /admin -> PrivateFeature -> ModerationBoard
 *   `-- GET/PATCH /api/admin/reports
 */
