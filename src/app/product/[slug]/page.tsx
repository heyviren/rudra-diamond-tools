import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { Gallery } from "@/components/Gallery";
import { Icon, WhatsAppIcon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";
import { SieveCharts } from "@/components/SieveCharts";
import { getProduct, products, relatedProducts } from "@/data/products";
import { buildMetadata, productPageJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

// Pre-render every product at build time (fully static HTML = fastest + best for crawling).
export const dynamicParams = false;
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return buildMetadata({
    title: p.metaTitle,
    description: p.metaDescription,
    path: `/product/${p.slug}/`,
    keywords: p.keywords,
    image: p.images[0].src,
  });
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();

  const waText = encodeURIComponent(`Hello, I'm interested in the ${p.name}. Please share price and availability.`);

  return (
    <>
      <JsonLd data={productPageJsonLd(p)} />
      <PageHero
        title={p.name}
        crumbs={[
          { name: "Products", path: "/products/" },
          { name: p.shortName, path: `/product/${p.slug}/` },
        ]}
      />

      <section className="section">
        <div className="container pd">
          <Gallery images={p.images} />

          <div className="pd__info">
            <span className="pd__cat">{p.category}</span>
            <h2 className="mt-0">{p.shortName} by Rudra</h2>
            <p className="lead">{p.intro}</p>

            <h3>Key features</h3>
            <ul className="checklist">
              {p.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>

            <div className="pd__meta">
              <div>
                <strong>Brand</strong>Rudra®
              </div>
              <div>
                <strong>Manufacturer</strong>
                {site.legalName}
              </div>
              <div>
                <strong>Made in</strong>Navsari, India
              </div>
            </div>

            <div className="btn-row">
              <Link href="/contact-us/" className="btn btn--primary">
                Request a Quote <Icon name="arrow" width={18} height={18} />
              </Link>
              <a href={`https://wa.me/${site.whatsapp}?text=${waText}`} className="btn btn--accent" target="_blank" rel="noopener">
                <WhatsAppIcon width={18} height={18} /> Enquire on WhatsApp
              </a>
              {p.amazon && (
                <a href={p.amazon} className="btn btn--ghost" target="_blank" rel="noopener sponsored">
                  <Icon name="cart" width={18} height={18} /> Buy on Amazon
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container split" style={{ alignItems: "start" }}>
          <article className="prose">
            {p.sections.map((s) => (
              <div key={s.heading}>
                <h2 className={s === p.sections[0] ? "mt-0" : undefined}>{s.heading}</h2>
                {s.paragraphs.map((para) => (
                  <p key={para.slice(0, 40)}>{para}</p>
                ))}
              </div>
            ))}
            <p>
              For product details, sizes or a quotation, <Link href="/contact-us/">contact Vishwa Engineering</Link> or
              browse our full range of <Link href="/products/">diamond tools</Link>.
            </p>
          </article>
          <aside className="card" style={{ position: "sticky", top: "calc(var(--header-h) + 1.5rem)" }}>
            <h2 style={{ fontSize: "1.25rem" }}>Who uses the {p.shortName}?</h2>
            <ul className="pill-list" style={{ marginBottom: "1.5rem" }}>
              {p.audience.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            <h3 style={{ fontSize: "1.05rem" }}>Wholesale, export &amp; private label</h3>
            <ul className="checklist checklist--sm">
              <li>Factory-direct {p.shortName.toLowerCase()} supply from Navsari, Gujarat, since {site.foundingYear}</li>
              <li>Bulk orders across India and export worldwide</li>
              <li>Your logo or brand laser-marked in-house for private-label orders</li>
              <li>Every piece checked before dispatch</li>
            </ul>
            <p>
              Call <a href={`tel:${site.phones[0].tel}`}>{site.phones[0].display}</a>, email{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a> or see{" "}
              <Link href="/export/">ordering for global buyers</Link>.
            </p>
          </aside>
        </div>
      </section>

      {p.charts && <SieveCharts kind={p.charts} />}

      {p.faqs.length > 0 && (
        <section className={`section${p.charts ? " section--soft" : ""}`}>
          <div className="container">
            <div className="section-head section-head--center">
              <div className="eyebrow">FAQ</div>
              <h2>{p.shortName} – frequently asked questions</h2>
            </div>
            <FaqList faqs={p.faqs} />
          </div>
        </section>
      )}

      <section className={`section${p.faqs.length && !p.charts ? " section--soft" : ""}`}>
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Related Products</div>
            <h2>You may also need</h2>
          </div>
          <div className="grid grid--4">
            {relatedProducts(p).map((r) => (
              <ProductCard key={r.slug} product={r} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
