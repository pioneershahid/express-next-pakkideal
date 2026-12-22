import PrivateFeature from "@/components/PrivateFeature";
import FavouritesBoard from "@/components/FavouritesBoard";
/** Mount the saved listing view under the existing authentication gate. */
export default function FavouritesPage() { return <PrivateFeature title="Favourites"><FavouritesBoard /></PrivateFeature>; }

/**
 * FavouritesPage - Manage saved listings.
 *
 * No props; delegates feature content to the authenticated layout.
 * Security: backend enforces account ownership.
 * /favourites -> PrivateFeature -> FavouritesBoard
 *   `-- GET/DELETE /api/favourites
 */
