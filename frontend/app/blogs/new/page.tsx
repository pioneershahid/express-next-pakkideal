import PrivateFeature from "@/components/PrivateFeature";
import { BlogForm } from "@/components/BlogBoard";
/** Render the blogs/new route using its feature component. The page supplies the feature?s initial view. */
export default function NewBlogPage() { return <PrivateFeature title="New blog"><BlogForm /></PrivateFeature>; }
