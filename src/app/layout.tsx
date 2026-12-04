import type { Metadata, Viewport } from "next";
import { ViewTransition } from "react";
import "@fontsource-variable/sora";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { SharedSvgDefs } from "@/components/illustrations/SharedSvgDefs";
import { site } from "@/content/site";
import { organizationJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default:
      "AXLGROW Technologies | Staff Management, Digital Marketing & IT Services in Dubai",
    template: "%s | AXLGROW Technologies",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "business solutions Dubai",
    "staff management Dubai",
    "recruitment UAE",
    "workforce outsourcing",
    "digital marketing agency Dubai",
    "SEO Dubai",
    "website development Dubai",
    "IT services Dubai",
    "custom software development",
    "AI integration",
  ],
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_AE",
    title: "AXLGROW Technologies | Innovate • Elevate • Grow",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "AXLGROW Technologies | Innovate • Elevate • Grow",
    description: site.description,
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#0B1A3A",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="antialiased" suppressHydrationWarning>
      <head>
        {/* Enables scroll-reveal styles only when JS runs, so content never hides without it */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd()),
          }}
        />
      </head>
      <body className="flex min-h-dvh flex-col">
        <SharedSvgDefs />
        <a
          href="#main"
          className="sr-only z-[60] rounded-md bg-navy-900 px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {/* Subtle crossfade between pages (View Transitions API; no-op where unsupported) */}
          <ViewTransition default="page">{children}</ViewTransition>
        </main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
