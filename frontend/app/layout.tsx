import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "PakkiDeal | Buy local, sell simply", template: "%s | PakkiDeal" },
  description: "Discover pre-loved finds, browse local marketplace listings, contact sellers and negotiate your next great deal.",
};

/** Wrap all App Router pages in the shared document structure, header, main content and footer. Children represents the active route. */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <div className="site-content">{children}</div>
        <Footer />
      </body>
    </html>
  );
}

/**
 * RootLayout - Shared HTML shell, metadata, styles and navigation.
 *
 * Prop: children is the active route content.
 * RootLayout (children)
 *   |-- Navbar -> verified user lookup
 *   |-- active page
 *   `-- Footer
 */
