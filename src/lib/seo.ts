import type { Metadata } from "next";
import { absoluteUrl, site, type Address } from "./site";
import type { Faq, Product } from "@/data/products";
import type { Service } from "@/data/services";

const DEFAULT_SHARE_IMAGE = "/opengraph-image";

interface PageSeo {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  /** Use the title as-is, without the "| Rudra Diamond Tools" template. */
  absoluteTitle?: boolean;
}

/** Builds complete per-page metadata: canonical, Open Graph, Twitter, keywords. */
export function buildMetadata({ title, description, path, keywords, image, absoluteTitle = true }: PageSeo): Metadata {
  const url = absoluteUrl(path);
  // A page that sets its own openGraph replaces the inherited one, image included, so fall back to the
  // site-wide branded share image (app/opengraph-image.tsx) when a page has no photo of its own.
  const images = image
    ? [{ url: image, alt: title }]
    : [{ url: DEFAULT_SHARE_IMAGE, width: 1200, height: 630, alt: `${site.name} – Diamond Tools Manufacturer in India` }];
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: site.name,
      locale: "en_IN",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image ?? DEFAULT_SHARE_IMAGE],
    },
  };
}

/* ------------------------------------------------------------------ */
/* JSON-LD structured data (schema.org)                                */
/* ------------------------------------------------------------------ */

const ORG_ID = `${site.url}/#organization`;
const WEBSITE_ID = `${site.url}/#website`;

const postal = (a: Address) => ({
  "@type": "PostalAddress",
  streetAddress: a.street,
  addressLocality: a.city,
  addressRegion: a.region,
  postalCode: a.postalCode,
  addressCountry: a.country,
});

/** Organization + LocalBusiness (manufacturer) + WebSite — rendered on every page. */
export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness"],
        "@id": ORG_ID,
        name: site.legalName,
        alternateName: [site.name, "Rudra", "Vishwa Engineering Navsari"],
        description: site.description,
        url: site.url,
        logo: { "@type": "ImageObject", url: absoluteUrl(site.logo) },
        image: absoluteUrl("/images/hero-diamond-tools.webp"),
        foundingDate: String(site.foundingYear),
        email: site.email,
        telephone: site.phones[0].tel,
        taxID: site.gstin,
        identifier: [
          { "@type": "PropertyValue", propertyID: "GSTIN", value: site.gstin },
          { "@type": "PropertyValue", propertyID: "IEC", value: site.iec },
          { "@type": "PropertyValue", propertyID: "Udyam Registration Number (MSME)", value: site.udyam },
        ],
        address: postal(site.workshop),
        hasMap: site.mapsUrl,
        areaServed: [
          { "@type": "Country", name: "India" },
          { "@type": "Country", name: "Thailand" },
          { "@type": "Country", name: "Russia" },
          "Worldwide",
        ],
        slogan: site.tagline,
        knowsAbout: ["Diamond tools export", "OEM private label diamond tools", "Diamond sieves", "Diamond grading tools", "Gemstone inspection tools", "Laser marking", "Laser engraving"],
        contactPoint: site.phones.map((p) => ({
          "@type": "ContactPoint",
          telephone: p.tel,
          contactType: "sales",
          areaServed: "Worldwide",
          availableLanguage: ["English", "Hindi", "Gujarati"],
        })),
        brand: { "@type": "Brand", name: site.brand, logo: absoluteUrl(site.logo) },
        memberOf: {
          "@type": "Organization",
          name: "Engineering Export Promotion Council of India (EEPC India)",
          url: "https://www.eepcindia.org",
        },
        sameAs: [site.social.facebook, site.social.instagram],
        department: [
          { "@type": "LocalBusiness", name: `${site.legalName} – Office`, address: postal(site.office), telephone: site.phones[1].tel },
        ],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: site.url,
        name: site.name,
        publisher: { "@id": ORG_ID },
        inLanguage: "en",
      },
    ],
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}

/**
 * Product pages are described as a WebPage, not a schema.org Product: Google reports a
 * Product without a price, review or rating as invalid, and we sell by quotation.
 * Switch back to Product (with "offers") if real prices are ever shown on the page.
 */
export function productPageJsonLd(p: Product) {
  const url = absoluteUrl(`/product/${p.slug}/`);
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: p.metaTitle,
    description: p.metaDescription,
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORG_ID },
    primaryImageOfPage: { "@type": "ImageObject", url: absoluteUrl(p.images[0].src), caption: p.images[0].alt },
    image: p.images.map((i) => absoluteUrl(i.src)),
    keywords: p.keywords.join(", "),
    inLanguage: "en",
  };
}

export function serviceJsonLd(s: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    serviceType: s.name,
    description: s.metaDescription,
    url: absoluteUrl(`/service/${s.slug}/`),
    image: absoluteUrl(s.image.src),
    provider: { "@id": ORG_ID },
    areaServed: ["India", "Worldwide"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${s.name} options`,
      itemListElement: s.offerings.map((o) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: o.title, description: o.text },
      })),
    },
  };
}

export function itemListJsonLd(name: string, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: absoluteUrl(it.path),
      name: it.name,
    })),
  };
}

export function faqJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
