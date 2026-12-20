import PrivateFeature from "@/components/PrivateFeature";
import { OrderDetail } from "@/components/OrderBoard";
export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) { const { id } = await params; return <PrivateFeature title="Order details"><OrderDetail key={id} id={id} /></PrivateFeature>; }
