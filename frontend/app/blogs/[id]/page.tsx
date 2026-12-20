import PrivateFeature from "@/components/PrivateFeature";
import { BlogDetail } from "@/components/BlogBoard";
export default async function BlogPage({ params }: { params: Promise<{ id: string }> }) { const { id } = await params; return <PrivateFeature title="Blog details"><BlogDetail key={id} id={id} /></PrivateFeature>; }
