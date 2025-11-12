import type { Metadata } from "next";
import "./globals.css";

import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.baseUrl),
  title: `${SITE.name} — ${SITE.tagline}`,
  description: SITE.description,
  openGraph: {
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    url: SITE.baseUrl,
    siteName: SITE.name,
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        
        <main>{children}</main>
        <footer className="container my-16 text-sm opacity-70">
          © {new Date().getFullYear()} {SITE.name}. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
