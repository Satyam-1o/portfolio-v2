import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { PageTransition } from "@/components/page-transition";
import { site } from "@/content/site";

/** Self-hosted Umami — cookieless page views, no consent banner needed. */
const ANALYTICS_SRC =
  process.env.NEXT_PUBLIC_ANALYTICS_SRC ?? "https://stats.satyyam.me/script.js";
const ANALYTICS_ID =
  process.env.NEXT_PUBLIC_ANALYTICS_ID ?? "9f3900fb-320d-4e6e-8a89-dd45e212bc25";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.name,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    type: "website",
    title: site.name,
    description: site.description,
    siteName: site.name,
  },
  twitter: {
    card: "summary",
    title: site.name,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0e0e0e",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-bg text-fg">
        <PageTransition>{children}</PageTransition>
        {/* Umami: tracks History-API route changes, so client-side
            navigations count as page views too. */}
        <Script
          src={ANALYTICS_SRC}
          data-website-id={ANALYTICS_ID}
          strategy="afterInteractive"
          defer
        />
      </body>
    </html>
  );
}
