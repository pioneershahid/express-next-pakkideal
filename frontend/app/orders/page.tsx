import PrivateFeature from "@/components/PrivateFeature";
import OrderBoard from "@/components/OrderBoard";
/** Render the orders route using its feature component. The page supplies the feature?s initial view. */
export default function OrdersPage() { return <PrivateFeature title="Orders"><OrderBoard /></PrivateFeature>; }

/**
 * OrdersPage - Browse account orders.
 *
 * No props; delegates feature content to the authenticated layout.
 * Security: backend enforces ownership.
 * /orders -> PrivateFeature -> OrderBoard
 *   `-- GET /api/orders
 */
