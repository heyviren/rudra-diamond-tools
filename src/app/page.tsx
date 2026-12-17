import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { HeroGraphic } from "@/components/HeroGraphic";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { ProductCard } from "@/components/ProductCard";
import { SectionHead } from "@/components/SectionHead";
import { ServiceCard } from "@/components/ServiceCard";
import { clients, commitments, homeFaqs, testimonials } from "@/data/company";
import { products } from "@/data/products";
import { services } from "@/data/services";
import { buildMetadata, itemListJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Diamond Tools Manufacturer in India | Rudra Diamond Tools",
  description:
    "Rudra Diamond Tools by Vishwa Engineering — manufacturer & exporter of diamond sieves, loupes, tweezers, ring sizers and grading tools in Navsari, Gujarat since 1995.",
  path: "/",
  keywords: [
    "diamond tools manufacturer",
    "diamond sieves manufacturer India",
    "diamond grading tools",
    "diamond tools Surat",
    "diamond tools Navsari",
    "Rudra diamond tools",
    "Vishwa Engineering",
  ],
});

const industries = [
  { icon: "diamond", title: "Diamond Manufacturing", text: "Sieves and sorting tools for rough and polished diamond processing units." },
  { icon: "quality", title: "Gem Laboratories", text: "Inspection and handling tools for grading and sample review." },
  { icon: "range", title: "Jewellery Showrooms", text: "Ring sizers, ring sticks and loupes for counters and fittings." },
  { icon: "factory", title: "Jewellery Workshops", text: "Tweezers, holders and washing jars for setting and finishing benches." },
] as const;

export default function HomePage() {
  const featured = products.slice(0, 8);
  return (
    <>
      <JsonLd
        data={itemListJsonLd(
          "Rudra Diamond Tools – Products",
          products.map((p) => ({ name: p.name, path: `/product/${p.slug}/` })),
        )}
      />

      {/* ---------------- Hero ---------------- */}
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <div className="eyebrow">Rudra Diamond Tools · Since {site.foundingYear}</div>
            <h1>
              Precision <span>Diamond Tools</span> Manufacturer in India
            </h1>
            <p className="lead">
              Where precision meets innovation. Vishwa Engineering crafts world-class diamond sieves, loupes, tweezers and
              grading tools in Navsari, Gujarat — trusted by jewellers, traders and gem labs across India.
            </p>
            <div className="btn-row">
              <Link href="/products/" className="btn btn--primary">
                Explore Products <Icon name="arrow" width={18} height={18} />
              </Link>
              <Link href="/contact-us/" className="btn btn--ghost">
                Get a Quote
              </Link>
            </div>
            <ul className="hero__badges" style={{ listStyle: "none", padding: 0 }}>
              <li>
                <Icon name="check" /> Manufacturer &amp; Exporter
              </li>
              <li>
                <Icon name="check" /> Stainless Steel Build
              </li>
              <li>
                <Icon name="check" /> Pan-India &amp; Export Delivery
              </li>
            </ul>
          </div>

          <div className="hero__visual">
            <HeroGraphic />
            <div className="hero__img">
              <Image
                src="/images/hero-diamond-tools.webp"
                alt="Rudra diamond sieves, washing jars and grading tools manufactured by Vishwa Engineering"
                width={892}
                height={600}
                priority
                fetchPriority="high"
                sizes="(max-width: 960px) 100vw, 560px"
              />
            </div>
            <div className="hero__float hero__float--a">
              <span className="dot">
                <Icon name="clock" />
              </span>
              <span>
                <strong>{new Date().getFullYear() - site.foundingYear}+ years</strong>
                of manufacturing
              </span>
            </div>
            <div className="hero__float hero__float--b">
              <span className="dot">
                <Icon name="diamond" />
              </span>
              <span>
                <strong>{products.length} tools</strong>
                in the Rudra range
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Stats ---------------- */}
      <section className="stats" aria-label="Company highlights">
        <div className="container">
          <div className="stats__grid">
            <div className="stat">
              <div className="stat__num">
                {site.foundingYear}
              </div>
              <div className="stat__label">Established in Navsari</div>
            </div>
            <div className="stat">
              <div className="stat__num">
                {products.length}
                <em>+</em>
              </div>
              <div className="stat__label">Diamond tool products</div>
            </div>
            <div className="stat">
              <div className="stat__num">
                {services.length}
              </div>
              <div className="stat__label">Laser marking services</div>
            </div>
            <div className="stat">
              <div className="stat__num">
                <em>B2B</em>
              </div>
              <div className="stat__label">Bulk, retail &amp; export</div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- About ---------------- */}
      <section className="section" aria-labelledby="about-title">
        <div className="container split">
          <div className="frame-wrap">
            <div className="frame frame--deco">
              <Image
                src="/images/cta-diamond-sieves.webp"
                alt="Stainless steel Rudra diamond sieves made in Navsari, Gujarat"
                width={892}
                height={600}
                sizes="(max-width: 860px) 100vw, 50vw"
              />
            </div>
          </div>
          <div>
            <div className="eyebrow">About Us</div>
            <h2 id="about-title">Diamond tools crafted with precision since {site.foundingYear}</h2>
            <p>
              Founded in {site.foundingYear} in Navsari, Gujarat, <strong>Vishwa Engineering</strong> is a renowned
              manufacturer, exporter and supplier in the diamond tools industry. Under our <strong>Rudra</strong> brand we
              specialise in high-quality <Link href="/product/diamond-sieve/">diamond sieves</Link> and other essential
              tools — delivered with premium quality, a wide variety, unbeatable prices, safe packaging and prompt
              delivery.
            </p>
            <div className="vm">
              <div className="vm__item">
                <div>
                  <h3>Our Vision</h3>
                  <p>
                    To lead the diamond tools industry through innovation and excellence, setting global benchmarks in
                    quality and sustainability.
                  </p>
                </div>
              </div>
              <div className="vm__item">
                <div>
                  <h3>Our Mission</h3>
                  <p>
                    Dedicated to crafting superior diamond tools, we aim to exceed customer expectations with unmatched
                    quality, innovation and service.
                  </p>
                </div>
              </div>
            </div>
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

      {/* ---------------- Products ---------------- */}
      <section className="section section--soft" aria-labelledby="products-title">
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "1rem", flexWrap: "wrap" }}>
            <SectionHead eyebrow="Our Products" title={<span id="products-title">Diamond grading &amp; sorting tools</span>}>
              Professional-grade tools for sorting, inspecting, handling and sizing — engineered for jewellers,
              gemologists and diamond traders.
            </SectionHead>
            <Link href="/products/" className="btn btn--ghost" style={{ marginBottom: "3rem" }}>
              View all products <Icon name="arrow" width={18} height={18} />
            </Link>
          </div>
          <div className="grid grid--4">
            {featured.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Why choose us ---------------- */}
      <section className="section" aria-labelledby="why-title">
        <div className="container">
          <SectionHead eyebrow="Why Choose Us" title={<span id="why-title">Built on quality, trusted for decades</span>} center>
            Vishwa Engineering is dedicated to delivering excellence to every client. Our commitment is reflected in:
          </SectionHead>
          <div className="grid grid--3">
            {commitments.map((c) => (
              <div className="card" key={c.title}>
                <div className="card__icon">
                  <Icon name={c.icon} />
                </div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Industries ---------------- */}
      <section className="section section--soft" aria-labelledby="ind-title">
        <div className="container">
          <SectionHead eyebrow="Who We Serve" title={<span id="ind-title">Tools for every stage of the diamond trade</span>} center />
          <div className="grid grid--4">
            {industries.map((i) => (
              <div className="card" key={i.title}>
                <div className="card__icon">
                  <Icon name={i.icon} />
                </div>
                <h3>{i.title}</h3>
                <p>{i.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Services ---------------- */}
      <section className="section" aria-labelledby="svc-title">
        <div className="container">
          <SectionHead eyebrow="Our Services" title={<span id="svc-title">Laser marking &amp; engraving services</span>}>
            Precise, permanent marking for jewellery and industrial parts — logos, serial numbers, barcodes and QR codes on
            metals, plastics, glass and more.
          </SectionHead>
          <div className="grid grid--3">
            {services.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Testimonials ---------------- */}
      <section className="section section--dark" aria-labelledby="reviews-title">
        <div className="container">
          <SectionHead eyebrow="Client Reviews" title={<span id="reviews-title">What our customers say</span>} center>
            Jewellers and traders across India rely on Rudra tools every day.
          </SectionHead>
          <div className="grid grid--3">
            {testimonials.map((t) => (
              <figure className="tcard" key={t.name}>
                <div className="tcard__stars" aria-hidden="true">
                  &ldquo;
                </div>
                <blockquote>
                  <p className="mt-0" style={{ margin: 0 }}>
                    “{t.quote}”
                  </p>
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
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Clients ---------------- */}
      <section className="section" aria-labelledby="clients-title" style={{ paddingBottom: 0 }}>
        <div className="container">
          <SectionHead eyebrow="Our Valuable Clients" title={<span id="clients-title">Trusted by leading businesses</span>} center />
          <ul className="clients" style={{ padding: 0, margin: 0 }}>
            {clients.map((c) => (
              <li key={c.name}>
                <Image src={c.logo} alt={`${c.name} – client of Vishwa Engineering`} width={140} height={56} style={{ objectFit: "contain" }} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------------- FAQ ---------------- */}
      <section className="section" aria-labelledby="faq-title">
        <div className="container">
          <SectionHead eyebrow="FAQ" title={<span id="faq-title">Frequently asked questions</span>} center />
          <FaqList faqs={homeFaqs} />
        </div>
      </section>

      <CtaBand
        title="Experience the precision of excellence"
        text="Explore our range of top-quality diamond sieves and specialised tools, and take the first step towards unparalleled craftsmanship and efficiency."
      />
    </>
  );
}
