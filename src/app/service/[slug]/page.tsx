import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { Icon, WhatsAppIcon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { ServiceCard } from "@/components/ServiceCard";
import { getService, services } from "@/data/services";
import { buildMetadata, serviceJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return buildMetadata({
    title: s.metaTitle,
    description: s.metaDescription,
    path: `/service/${s.slug}/`,
    keywords: s.keywords,
    image: s.image.src,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const others = services.filter((x) => x.slug !== s.slug);
  const waText = encodeURIComponent(`Hello, I'd like a quotation for ${s.name}.`);

  return (
    <>
      <JsonLd data={serviceJsonLd(s)} />
      <PageHero
        title={s.name}
        intro={s.summary}
        crumbs={[
          { name: "Services", path: "/services/" },
          { name: s.name, path: `/service/${s.slug}/` },
        ]}
      />

      <section className="section">
        <div className="container split">
          <div className="frame-wrap">
            <div className="frame frame--deco">
              <Image src={s.image.src} alt={s.image.alt} width={700} height={700} priority sizes="(max-width: 860px) 100vw, 50vw" />
            </div>
          </div>
          <div>
            <div className="eyebrow">{s.name} at Vishwa Engineering</div>
            <h2>Precise, permanent results for every order</h2>
            <p className="lead">{s.intro}</p>
            <div className="vm">
              {s.highlights.map((h) => (
                <div className="vm__item" key={h.title}>
                  <div>
                    <h3>{h.title}</h3>
                    <p>{h.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="btn-row" style={{ marginTop: "1.75rem" }}>
              <Link href="/contact-us/" className="btn btn--primary">
                Enquire Now <Icon name="arrow" width={18} height={18} />
              </Link>
              <a href={`https://wa.me/${site.whatsapp}?text=${waText}`} className="btn btn--accent" target="_blank" rel="noopener">
                <WhatsAppIcon width={18} height={18} /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">What We Offer</div>
            <h2>Our {s.name.toLowerCase()} includes</h2>
          </div>
          <div className="grid grid--4">
            {s.offerings.map((o) => (
              <div className="card" key={o.title}>
                <div className="card__icon">
                  <Icon name="laser" />
                </div>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid grid--2">
          <div>
            <h2 style={{ fontSize: "1.6rem" }}>Industries we serve</h2>
            <ul className="checklist">
              {s.industries.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 style={{ fontSize: "1.6rem" }}>Materials we work with</h2>
            <ul className="pill-list">
              {s.materials.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {s.faqs.length > 0 && (
        <section className="section section--soft">
          <div className="container">
            <div className="section-head section-head--center">
              <div className="eyebrow">FAQ</div>
              <h2>{s.name} – common questions</h2>
            </div>
            <FaqList faqs={s.faqs} />
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Other Services</div>
            <h2>Explore more services</h2>
          </div>
          <div className="grid grid--2">
            {others.map((o) => (
              <ServiceCard key={o.slug} service={o} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
