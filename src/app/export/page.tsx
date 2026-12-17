import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { FaqList } from "@/components/FaqList";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Credentials, ExportProcess, GlobalReach, WhyGlobal, delay } from "@/components/TrustSections";
import { exportFaqs } from "@/data/company";
import { products, type ProductCategory } from "@/data/products";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl, site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Diamond Tools Exporter from India – Wholesale & OEM Supply | Rudra",
  description:
    "Import diamond sieves, loupes, tweezers & grading tools direct from an MSME-registered, EEPC India member manufacturer in Gujarat. Wholesale, OEM & worldwide shipping.",
  path: "/export/",
  keywords: [
    "diamond tools exporter India",
    "diamond tools supplier Thailand",
    "diamond tools supplier Russia",
    "diamond tools supplier for export",
    "import diamond sieves from India",
    "wholesale diamond tools",
    "OEM diamond tools manufacturer",
    "private label diamond tweezers",
    "diamond sieve exporter",
    "gemstone tools wholesale supplier",
  ],
});

export default function ExportPage() {
  const categories = Array.from(new Set(products.map((p) => p.category))) as ProductCategory[];
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          url: absoluteUrl("/export/"),
          name: "Diamond tools export & wholesale supply",
          about: { "@id": `${site.url}/#organization` },
          audience: { "@type": "BusinessAudience", audienceType: "Importers, wholesalers, distributors and jewellery brands" },
        }}
      />
      <PageHero
        title="Diamond Tools Exporter from India — Wholesale & OEM Supply"
        intro="Source diamond sieves, loupes, tweezers, ring sizers and grading tools directly from the manufacturer. Factory pricing, private-label branding and delivery to your country."
        crumbs={[{ name: "Global Buyers", path: "/export/" }]}
      />

      {/* Intro */}
      <section className="section" aria-labelledby="exp-intro">
        <div className="container split">
          <div data-reveal="right">
            <div className="eyebrow">Buy direct from India</div>
            <h2 id="exp-intro">Your manufacturing partner in the world&apos;s diamond capital region</h2>
            <p>
              Vishwa Engineering has made Rudra diamond tools in Navsari, Gujarat since {site.foundingYear}. We are a
              registered Indian exporter (IEC <code>{site.iec}</code>), an MSME registered under Udyam{" "}
              (<code>{site.udyam}</code>) and a member of the Engineering Export Promotion Council of India (EEPC India),
              supplying importers, wholesalers, distributors,
              gem laboratories and jewellery brands who want dependable quality at manufacturer prices.
            </p>
            <ul className="checklist">
              <li>Already exporting to buyers in Thailand and Russia</li>
              <li>Mixed-product orders — combine sieves, loupes, tweezers and sizers in one shipment</li>
              <li>Private label: your logo laser-marked on the tools</li>
              <li>Samples available for new buyers before bulk orders</li>
              <li>Quotation with packing details and lead time for your destination</li>
            </ul>
            <div className="btn-row">
              <a href="#enquiry" className="btn btn--accent">
                Request export price list <Icon name="arrow" width={18} height={18} />
              </a>
              <a href={site.brochure} className="btn btn--ghost" target="_blank" rel="noopener">
                <Icon name="download" width={18} height={18} /> Brochure (PDF)
              </a>
            </div>
          </div>
          <div className="media-stack" data-reveal="left">
            <div className="media-stack__main" data-parallax="0.05">
              <Image
                src="/images/hero-diamond-tools.webp"
                alt="Rudra diamond tools ready for export from Vishwa Engineering, India"
                width={892}
                height={600}
                sizes="(max-width: 860px) 100vw, 50vw"
              />
            </div>
            <div className="media-stack__badge">
              <strong>IEC</strong>
              <span>Registered exporter</span>
            </div>
          </div>
        </div>
      </section>

      <WhyGlobal headingId="exp-why" />

      {/* Range for wholesale */}
      <section className="section section--soft" aria-labelledby="exp-range">
        <div className="container">
          <div className="section-head section-head--center" data-reveal>
            <div className="eyebrow">Wholesale range</div>
            <h2 id="exp-range">Everything a diamond bench needs, from one supplier</h2>
            <p>Consolidate your sourcing — order across our full range in a single shipment.</p>
          </div>
          <div className="grid grid--3">
            {categories.map((c, i) => {
              const items = products.filter((p) => p.category === c);
              return (
                <div className="range-card" key={c} data-reveal style={delay(i)} data-spot>
                  <div className="range-card__img">
                    <Image src={items[0].images[0].src} alt={items[0].images[0].alt} fill sizes="(max-width: 860px) 100vw, 33vw" />
                  </div>
                  <h3>{c}</h3>
                  <ul>
                    {items.map((p) => (
                      <li key={p.slug}>
                        <Link href={`/product/${p.slug}/`}>{p.shortName}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ExportProcess headingId="exp-process" />
      <GlobalReach headingId="exp-reach" />
      <Credentials headingId="exp-cred" />

      <section className="section" aria-labelledby="exp-faq">
        <div className="container">
          <div className="section-head section-head--center" data-reveal>
            <div className="eyebrow">Export FAQ</div>
            <h2 id="exp-faq">Questions from international buyers</h2>
          </div>
          <div data-reveal>
            <FaqList faqs={exportFaqs} />
          </div>
        </div>
      </section>

      <section className="section section--ink rfq" aria-label="Export enquiry">
        <div className="glow glow--b" aria-hidden="true" />
        <div className="container rfq__grid">
          <div data-reveal="right">
            <div className="eyebrow">Export enquiry</div>
            <h2>
              Get a quotation for <span className="grad-text">your country</span>
            </h2>
            <p>
              Include the products, approximate quantities, any branding you need and your destination. We&apos;ll reply
              with prices, packing and lead time.
            </p>
            <p>
              Prefer email? Write to <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </div>
          <div className="rfq__form" data-reveal="left">
            <ContactForm defaultBuyer="Importer / Distributor" />
          </div>
        </div>
      </section>
    </>
  );
}
