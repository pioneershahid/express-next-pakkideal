import PrivateFeature from "@/components/PrivateFeature";
import { BlogForm } from "@/components/BlogBoard";
/** Render the blogs/new route using its feature component. The page supplies the feature?s initial view. */
export default function NewBlogPage() { return <PrivateFeature title="New blog"><BlogForm /></PrivateFeature>; }

/**
 * NewBlogPage - Create a blog.
 *
 * No props; delegates feature content to the authenticated layout.
 * Security: backend enforces identity and content validation.
 * /blogs/new -> PrivateFeature -> BlogForm
 *   `-- POST /api/blogs
 */
