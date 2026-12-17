import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { FaqList } from "@/components/FaqList";
import { Icon, WhatsAppIcon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { ProductCard } from "@/components/ProductCard";
import { ServiceCard } from "@/components/ServiceCard";
import { Credentials, ExportProcess, GlobalReach, Marquee, WhyGlobal, delay } from "@/components/TrustSections";
import { clients, exportFaqs, homeFaqs, testimonials } from "@/data/company";
import { products } from "@/data/products";
import { services } from "@/data/services";
import { buildMetadata, itemListJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Diamond Tools Manufacturer & Exporter in India | Rudra Diamond Tools",
  description:
    "Rudra Diamond Tools by Vishwa Engineering — manufacturer & exporter of diamond sieves, loupes, tweezers, ring sizers and grading tools from Gujarat, India since 1995. Wholesale, OEM & worldwide shipping.",
  path: "/",
  keywords: [
    "diamond tools manufacturer",
    "diamond tools exporter India",
    "diamond sieves manufacturer India",
    "wholesale diamond sieves supplier",
    "diamond grading tools",
    "gemstone tools supplier",
    "OEM diamond tools",
    "diamond tools Surat",
    "Rudra diamond tools",
    "Vishwa Engineering",
  ],
});

const industries = [
  { icon: "diamond", title: "Diamond Manufacturers", text: "Sieves and sorting tools for rough and polished diamond processing units." },
  { icon: "quality", title: "Gem Laboratories", text: "Inspection and handling tools for grading and sample review." },
  { icon: "range", title: "Jewellery Retail", text: "Ring sizers, ring sticks and loupes for counters and fittings." },
  { icon: "factory", title: "Workshops & Setters", text: "Tweezers, holders and washing jars for setting and finishing benches." },
  { icon: "globe", title: "Importers & Distributors", text: "Mixed-range bulk supply for resale in your home market." },
  { icon: "laser", title: "Brands & Private Label", text: "Laser-marked OEM tools carrying your own logo." },
] as const;

export default function HomePage() {
  const featured = products.slice(0, 8);
  const years = new Date().getFullYear() - site.foundingYear;
  const faqs = [...homeFaqs.slice(0, 3), ...exportFaqs.slice(1, 4), ...homeFaqs.slice(3)];

  return (
    <>
      <JsonLd
        data={itemListJsonLd(
          "Rudra Diamond Tools – Products",
          products.map((p) => ({ name: p.name, path: `/product/${p.slug}/` })),
        )}
      />

      {/* ================= Hero ================= */}
      <section className="xhero" aria-labelledby="hero-title">
        <div className="xhero__bg" aria-hidden="true">
          <span className="blob blob--1" />
          <span className="blob blob--2" />
          <span className="blob blob--3" />
          <span className="xhero__grid" />
        </div>
        <div className="container xhero__inner">
          <div className="xhero__copy">
            <div className="pill-badge xin" style={delay(0)}>
              <span className="pill-badge__dot" /> Manufacturer &amp; Exporter · India · Since {site.foundingYear}
            </div>
            <h1 id="hero-title" className="xin" style={delay(1)}>
              Precision <span className="grad-text">diamond tools</span>, made in India for the world&apos;s diamond trade
            </h1>
            <p className="xhero__lead xin" style={delay(2)}>
              Rudra Diamond Tools by Vishwa Engineering manufactures diamond sieves, loupes, tweezers, ring sizers and
              grading tools near Surat — supplied factory-direct to jewellers, gem labs and importers worldwide.
            </p>
            <div className="btn-row xin" style={delay(3)}>
              <Link href="/contact-us/#enquiry" className="btn btn--accent btn--lg">
                Request a Quote <Icon name="arrow" width={18} height={18} />
              </Link>
              <Link href="/products/" className="btn btn--glass btn--lg">
                Explore Products
              </Link>
            </div>
            <ul className="xhero__trust xin" style={delay(4)}>
              <li>
                <Icon name="check" /> MSME registered
              </li>
              <li>
                <Icon name="check" /> IEC export licensed
              </li>
              <li>
                <Icon name="check" /> EEPC India member
              </li>
              <li>
                <Icon name="check" /> Exporting to Thailand &amp; Russia
              </li>
              <li>
                <Icon name="check" /> OEM / private label
              </li>
            </ul>
          </div>

          <div className="xhero__visual xin" style={delay(2)}>
            <div className="xhero__ring" aria-hidden="true" />
            <div className="xhero__ring xhero__ring--2" aria-hidden="true" />
            <div className="xhero__card" data-parallax="0.06">
              <Image
                src="/images/hero-diamond-tools.webp"
                alt="Rudra diamond sieves, washing jars and grading tools manufactured by Vishwa Engineering in India"
                width={892}
                height={600}
                priority
                fetchPriority="high"
                sizes="(max-width: 960px) 100vw, 560px"
              />
            </div>
            <div className="chip chip--a" data-parallax="0.14">
              <span className="chip__icon">
                <Icon name="clock" />
              </span>
              <span>
                <strong>{years}+ years</strong>
                of manufacturing
              </span>
            </div>
            <div className="chip chip--b" data-parallax="-0.1">
              <span className="chip__icon">
                <Icon name="globe" />
              </span>
              <span>
                <strong>Export ready</strong>
                IEC {site.iec}
              </span>
            </div>
            <svg className="xhero__gem" viewBox="0 0 120 100" aria-hidden="true">
              <defs>
                <linearGradient id="gem-g" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#ffffff" />
                  <stop offset=".5" stopColor="#ff7cc4" />
                  <stop offset="1" stopColor="#6d7bff" />
                </linearGradient>
              </defs>
              <path d="M30 5h60l25 28-55 62L5 33z" fill="url(#gem-g)" opacity=".9" />
              <path d="M5 33h110M30 5l15 28 15 62 15-62 15-28M45 33 60 5l15 28" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1.5" />
            </svg>
          </div>
        </div>
        <a href="#after-hero" className="scroll-cue" aria-label="Scroll to content">
          <span />
        </a>
      </section>

      {/* ================= Marquee ================= */}
      <div id="after-hero">
        <Marquee items={products.map((p) => p.shortName)} />
      </div>

      {/* ================= Stats ================= */}
      <section className="xstats" aria-label="Company highlights">
        <div className="container xstats__grid">
          <div className="xstat" data-reveal style={delay(0)}>
            <div className="xstat__num">
              <span data-count={years}>{years}</span>
              <em>+</em>
            </div>
            <div className="xstat__label">Years manufacturing since {site.foundingYear}</div>
          </div>
          <div className="xstat" data-reveal style={delay(1)}>
            <div className="xstat__num">
              <span data-count={products.length}>{products.length}</span>
              <em>+</em>
            </div>
            <div className="xstat__label">Diamond tool product lines</div>
          </div>
          <div className="xstat" data-reveal style={delay(2)}>
            <div className="xstat__num">
              <span data-count={100}>100</span>
              <em>%</em>
            </div>
            <div className="xstat__label">Pieces inspected before dispatch</div>
          </div>
          <div className="xstat" data-reveal style={delay(3)}>
            <div className="xstat__num">
              <em>B2B</em>
            </div>
            <div className="xstat__label">Wholesale, retail &amp; export supply</div>
          </div>
        </div>
      </section>

      {/* ================= About ================= */}
      <section className="section" aria-labelledby="about-title">
        <div className="container split">
          <div className="media-stack" data-reveal="right">
            <div className="media-stack__main" data-parallax="0.05">
              <Image
                src="/images/cta-diamond-sieves.webp"
                alt="Stainless steel Rudra diamond sieves made in Navsari, Gujarat"
                width={892}
                height={600}
                sizes="(max-width: 860px) 100vw, 50vw"
              />
            </div>
            <div className="media-stack__badge">
              <strong>{site.foundingYear}</strong>
              <span>Founded in Navsari</span>
            </div>
          </div>
          <div data-reveal="left">
            <div className="eyebrow">About Vishwa Engineering</div>
            <h2 id="about-title">Three decades of precision, from the heart of the diamond industry</h2>
            <p>
              Founded in {site.foundingYear} in Navsari, Gujarat — next door to Surat, where most of the world&apos;s
              diamonds are cut and polished — <strong>Vishwa Engineering</strong> manufactures the everyday tools diamond
              professionals depend on. Under our <strong>Rudra</strong> brand we make{" "}
              <Link href="/product/diamond-sieve/">diamond sieves</Link>, loupes, tweezers, ring sizers and more.
            </p>
            <ul className="checklist">
              <li>Built for daily use by working diamond and jewellery professionals</li>
              <li>Factory-direct pricing for wholesale and export buyers</li>
              <li>Laser marking in-house for branding and part numbering</li>
            </ul>
            <div className="btn-row" style={{ marginTop: "1.75rem" }}>
              <Link href="/about-us/" className="btn btn--primary">
                More About Us
              </Link>
              <a href={site.brochure} className="btn btn--ghost" target="_blank" rel="noopener">
                <Icon name="download" width={18} height={18} /> Brochure (PDF)
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= Why global buyers ================= */}
      <WhyGlobal />

      {/* ================= Products ================= */}
      <section className="section section--soft" aria-labelledby="products-title">
        <div className="container">
          <div className="head-row" data-reveal>
            <div className="section-head">
              <div className="eyebrow">Our Products</div>
              <h2 id="products-title">Diamond grading, sorting &amp; handling tools</h2>
              <p>
                Professional-grade tools for sorting, inspecting, handling and sizing — engineered for jewellers,
                gemologists, diamond traders and importers.
              </p>
            </div>
            <Link href="/products/" className="btn btn--ghost">
              View all {products.length} products <Icon name="arrow" width={18} height={18} />
            </Link>
          </div>
          <div className="grid grid--4">
            {featured.map((p, i) => (
              <div key={p.slug} data-reveal style={delay(i % 4)} className="reveal-cell">
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= Process ================= */}
      <ExportProcess />

      {/* ================= Global reach ================= */}
      <GlobalReach />

      {/* ================= Industries ================= */}
      <section className="section" aria-labelledby="ind-title">
        <div className="container">
          <div className="section-head section-head--center" data-reveal>
            <div className="eyebrow">Who We Serve</div>
            <h2 id="ind-title">Tools for every stage of the diamond trade</h2>
          </div>
          <div className="grid grid--3">
            {industries.map((it, i) => (
              <div className="icard" key={it.title} data-reveal style={delay(i)} data-spot>
                <div className="card__icon">
                  <Icon name={it.icon} />
                </div>
                <div>
                  <h3>{it.title}</h3>
                  <p>{it.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= Credentials ================= */}
      <Credentials />

      {/* ================= Services / OEM ================= */}
      <section className="section" aria-labelledby="svc-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <div className="eyebrow">Laser marking · OEM branding</div>
            <h2 id="svc-title">Your logo on our tools — and laser services for your parts</h2>
            <p>
              Precise, permanent marking for jewellery and industrial parts — logos, serial numbers, barcodes and QR codes
              on metals, plastics, glass and more. Ideal for private-label diamond tools.
            </p>
          </div>
          <div className="grid grid--3">
            {services.map((s, i) => (
              <div key={s.slug} data-reveal style={delay(i)} className="reveal-cell">
                <ServiceCard service={s} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= Testimonials ================= */}
      <section className="section section--ink tsection" aria-labelledby="reviews-title">
        <div className="glow glow--a" aria-hidden="true" />
        <div className="container">
          <div className="section-head section-head--center" data-reveal>
            <div className="eyebrow">Client Reviews</div>
            <h2 id="reviews-title">Trusted by professionals every working day</h2>
          </div>
        </div>
        <div className="tmarquee">
          <div className="tmarquee__track">
            {[false, true].map((dup) => (
              <ul key={String(dup)} className="tmarquee__row" aria-hidden={dup || undefined}>
                {testimonials.map((t) => (
                  <li key={t.name}>
                    <figure className="tcard">
                      <div className="tcard__stars" aria-hidden="true">
                        &ldquo;
                      </div>
                      <blockquote>
                        <p style={{ margin: 0 }}>“{t.quote}”</p>
                      </blockquote>
                      <figcaption>
                        <span className="tcard__avatar" aria-hidden="true">
                          {t.name.charAt(0)}
                        </span>
                        <span>
                          <span className="tcard__name">{t.name}</span>
                          <span className="tcard__place">{t.place}</span>
                        </span>
                      </figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      {/* ================= Clients ================= */}
      <section className="section section--tight" aria-labelledby="clients-title">
        <div className="container">
          <div className="section-head section-head--center" data-reveal>
            <div className="eyebrow">Our Valuable Clients</div>
            <h2 id="clients-title">Trusted by leading businesses</h2>
          </div>
          <ul className="clients" style={{ padding: 0, margin: 0 }}>
            {clients.map((c, i) => (
              <li key={c.name} data-reveal="zoom" style={delay(i)}>
                <Image src={c.logo} alt={`${c.name} – client of Vishwa Engineering`} width={140} height={56} style={{ objectFit: "contain" }} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="section section--soft" aria-labelledby="faq-title">
        <div className="container split split--top">
          <div data-reveal="right" className="sticky-col">
            <div className="eyebrow">FAQ</div>
            <h2 id="faq-title">Questions from buyers in India and abroad</h2>
            <p className="muted">
              Can&apos;t find your answer? Message us on WhatsApp or email — we usually reply within one business day.
            </p>
            <Link href="/export/" className="btn btn--ghost">
              Export information <Icon name="arrow" width={18} height={18} />
            </Link>
          </div>
          <div data-reveal="left">
            <FaqList faqs={faqs} />
          </div>
        </div>
      </section>

      {/* ================= RFQ ================= */}
      <section className="section section--ink rfq" aria-labelledby="rfq-title" id="quote">
        <div className="glow glow--b" aria-hidden="true" />
        <div className="container rfq__grid">
          <div data-reveal="right">
            <div className="eyebrow">Request a quotation</div>
            <h2 id="rfq-title">
              Tell us what you need. <span className="grad-text">We&apos;ll quote fast.</span>
            </h2>
            <p>
              Share the products, quantities and destination country. You&apos;ll get factory-direct pricing, packing details
              and lead time — from the manufacturer, not a middleman.
            </p>
            <ul className="rfq__contacts">
              <li>
                <a href={`mailto:${site.email}`}>
                  <span className="chip__icon">
                    <Icon name="mail" />
                  </span>
                  <span>
                    <small>Email</small>
                    {site.email}
                  </span>
                </a>
              </li>
              <li>
                <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener">
                  <span className="chip__icon">
                    <WhatsAppIcon />
                  </span>
                  <span>
                    <small>WhatsApp</small>
                    {site.phones[0].display}
                  </span>
                </a>
              </li>
              <li>
                <a href={`tel:${site.phones[1].tel}`}>
                  <span className="chip__icon">
                    <Icon name="phone" />
                  </span>
                  <span>
                    <small>Phone</small>
                    {site.phones[1].display}
                  </span>
                </a>
              </li>
            </ul>
          </div>
          <div data-reveal="left" className="rfq__form">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
