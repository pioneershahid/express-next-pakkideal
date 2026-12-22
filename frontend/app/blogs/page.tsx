import PrivateFeature from "@/components/PrivateFeature";
import BlogBoard from "@/components/BlogBoard";
/** Render the blogs route using its feature component. The page supplies the feature?s initial view. */
export default function BlogsPage() { return <PrivateFeature title="Blogs"><BlogBoard /></PrivateFeature>; }

/**
 * BlogsPage - Browse owned blogs.
 *
 * No props; delegates feature content to the authenticated layout.
 * Security: backend enforces ownership.
 * /blogs -> PrivateFeature -> BlogBoard
 *   `-- GET /api/blogs
 */
