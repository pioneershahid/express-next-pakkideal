import PrivateFeature from "@/components/PrivateFeature";
import ModerationBoard from "@/components/ModerationBoard";
/** Mount moderation under authentication; the API additionally verifies administrator membership. */
export default function AdminPage(){return <PrivateFeature title="Moderation"><ModerationBoard/></PrivateFeature>;}
