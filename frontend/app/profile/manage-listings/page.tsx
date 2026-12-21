import PrivateFeature from "@/components/PrivateFeature";
import ProductBoard from "@/components/ProductListings/ProductBoard";

/** Render the profile/manage-listings route using its feature component. The page supplies the feature?s initial view. */
export default function ListingsPage() { return <PrivateFeature title="My listings"><ProductBoard /></PrivateFeature>; }
