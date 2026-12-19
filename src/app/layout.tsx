import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ConnectDialog } from "@/components/contact/ConnectDialog";
import { SmoothScroll } from "@/components/fx/SmoothScroll";
import { site } from "@/content/site";
import "./globals.css";

// Inter carries headings and body (one variable file). EB Garamond italic, the
// brand-kit serif, is used only for short accent words, so it isn't preloaded.
const inter = localFont({
  src: "../fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
  adjustFontFallback: "Arial",
});

const garamond = localFont({
  src: "../fonts/eb-garamond-latin-500-italic.woff2",
  weight: "500",
  style: "italic",
  variable: "--font-garamond",
  display: "swap",
  preload: false,
  adjustFontFallback: "Times New Roman",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Marketing leader for growth, analytics and AI`,
    template: `%s | ${site.shortName}`,
  },
  description: site.description,
  applicationName: site.domain,
  authors: [{ name: site.name, url: site.url }],
  alternates: { canonical: "/", types: { "application/rss+xml": "/rss.xml" } },
  openGraph: {
    type: "website",
    siteName: site.domain,
    locale: "en_GB",
    url: site.url,
    images: [{ url: "/brand/og-image.png", width: 1200, height: 630, alt: `${site.domain}: ${site.headline}` }],
  },
  twitter: { card: "summary_large_image", images: ["/brand/og-image.png"] },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#111210",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${inter.variable} ${garamond.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-lime focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <div aria-hidden className="scroll-progress fixed inset-x-0 top-0 z-[60] h-[3px] bg-lime" />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <ConnectDialog />
        <SmoothScroll />
      </body>
    </html>
  );
}
