import PrivateFeature from "@/components/PrivateFeature";
import { BlogDetail } from "@/components/BlogBoard";
/** Render the blogs/[id] route using its feature component. Await the route parameters and pass the resource ID to the detail component. */
export default async function BlogPage({ params }: { params: Promise<{ id: string }> }) { const { id } = await params; return <PrivateFeature title="Blog details"><BlogDetail key={id} id={id} /></PrivateFeature>; }
