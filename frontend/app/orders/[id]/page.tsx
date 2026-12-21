import PrivateFeature from "@/components/PrivateFeature";
import { OrderDetail } from "@/components/OrderBoard";
/** Render the orders/[id] route using its feature component. Await the route parameters and pass the resource ID to the detail component. */
export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) { const { id } = await params; return <PrivateFeature title="Order details"><OrderDetail key={id} id={id} /></PrivateFeature>; }
