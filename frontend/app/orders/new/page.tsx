import PrivateFeature from "@/components/PrivateFeature";
import { OrderForm } from "@/components/OrderBoard";
/** Render the orders/new route using its feature component. The page supplies the feature?s initial view. */
export default function NewOrderPage() { return <PrivateFeature title="New order"><OrderForm /></PrivateFeature>; }

/**
 * NewOrderPage - Create an order.
 *
 * No props; delegates feature content to the authenticated layout.
 * Security: backend enforces ownership and price validation.
 * /orders/new -> PrivateFeature -> OrderForm
 *   `-- GET /api/products; POST /api/orders
 */
