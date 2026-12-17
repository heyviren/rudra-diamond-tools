import type { Metadata, Viewport } from "next";
import { Montserrat, Nunito } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { ScrollFx } from "@/components/ScrollFx";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { siteJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import "./globals.css";

// Self-hosted at build time by next/font: no render-blocking Google Fonts request.
const montserrat = Montserrat({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-montserrat", display: "swap" });
const nunito = Nunito({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-nunito", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Diamond Tools Manufacturer & Exporter in India | Rudra Diamond Tools",
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.legalName, url: site.url }],
  creator: site.legalName,
  publisher: site.legalName,
  category: "Manufacturing",
  formatDetection: { telephone: true, email: true, address: true },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: { siteName: site.name, locale: "en_IN", type: "website" },
  other: {
    "geo.region": "IN-GJ",
    "geo.placename": "Navsari, Gujarat",
  },
  // Add your Google Search Console / Bing verification codes here after launch:
  // verification: { google: "xxxxxxxx", other: { "msvalidate.01": "xxxxxxxx" } },
};

export const viewport: Viewport = {
  themeColor: "#0b0f2e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${montserrat.variable} ${nunito.variable}`} suppressHydrationWarning>
      <head>
        {/* Enables scroll-reveal styles only when JS runs, so content is never hidden from crawlers or no-JS users. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('fx')" }} />
      </head>
      <body>
        <ScrollFx />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <JsonLd data={siteJsonLd()} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
