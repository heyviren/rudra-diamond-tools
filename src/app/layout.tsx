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

/*
 * Runs before first paint so there is never a flash of the wrong theme.
 * - Adds .fx (scroll-reveal styles only apply when JS runs).
 *   If the page has loaded but ScrollFx never started (script files blocked or failed, as can
 *   happen with crawlers), .fx is removed again so no content stays invisible.
 * - Automatic night mode: follows the device's light/dark setting (prefers-color-scheme),
 *   and switches live when the device does (e.g. at sunset on phones set to "Automatic").
 * - A choice made with the header toggle (localStorage "theme") overrides it.
 */
const THEME_SCRIPT = `(function(){var d=document.documentElement;d.classList.add('fx');window.addEventListener('load',function(){setTimeout(function(){if(!window.__fxReady)d.classList.remove('fx')},1500)});var m=window.matchMedia('(prefers-color-scheme: dark)');function a(){var p=d.dataset.themeForce;try{p=localStorage.getItem('theme')||p}catch(e){}if(p!=='light'&&p!=='dark')p='auto';var t=p==='auto'?(m.matches?'dark':'light'):p;d.dataset.themePref=p;d.dataset.theme=t;d.style.colorScheme=t}a();window.__applyTheme=a;if(m.addEventListener)m.addEventListener('change',a);else if(m.addListener)m.addListener(a);window.addEventListener('storage',function(e){if(e.key==='theme')a()})})()`;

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
        {/* Scroll-reveal flag + automatic night mode, applied before paint (content is never hidden from crawlers or no-JS users). */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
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
