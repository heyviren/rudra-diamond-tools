import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { SectionHead } from "@/components/SectionHead";
import { clients, commitments, testimonials } from "@/data/company";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "About Vishwa Engineering | Diamond Tools Manufacturer Gujarat",
  description:
    "Diamond tools manufacturer & exporter in Navsari, Gujarat since 1995. Vishwa Engineering makes Rudra diamond sieves, loupes, tweezers, ring sizers and more.",
  path: "/about-us/",
  keywords: ["Vishwa Engineering", "diamond tools manufacturer Gujarat", "diamond sieve manufacturer Navsari", "about Rudra diamond tools"],
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Vishwa Engineering"
        intro={`Manufacturer, exporter and supplier of Rudra diamond tools — crafting precision in Navsari, Gujarat since ${site.foundingYear}.`}
        crumbs={[{ name: "About Us", path: "/about-us/" }]}
      />

      <section className="section">
        <div className="container split">
          <div>
            <div className="eyebrow">Welcome to Vishwa Engineering</div>
            <h2>Three decades of precision diamond tool making</h2>
            <p>
              Founded in {site.foundingYear} in Navsari, Gujarat, Vishwa Engineering is a renowned manufacturer, exporter
              and supplier in the diamond tools industry. With a commitment to excellence, we specialise in producing
              high-quality <Link href="/product/diamond-sieve/">diamond sieves</Link> and other essential tools under our
              registered <strong>Rudra</strong> brand.
            </p>
            <p>
              We take pride in our hard-working culture and the expertise of our skilled professionals, who are the
              cornerstone of our success. Our company is driven by a promise to deliver premium quality products, a wide
              variety, unbeatable prices, safe packaging and prompt delivery — ensuring a seamless experience for every
              customer.
            </p>
            <p>
              At Vishwa Engineering we maintain the highest standards in every aspect of our business, continually
              growing and evolving in our journey towards excellence. Alongside our tools, we also offer{" "}
              <Link href="/services/">laser marking and engraving services</Link> for jewellery and industrial customers.
            </p>
          </div>
          <div className="frame-wrap">
            <div className="frame frame--deco">
              <Image
                src="/images/hero-diamond-tools.webp"
                alt="Range of Rudra diamond tools by Vishwa Engineering"
                width={892}
                height={600}
                priority
                sizes="(max-width: 860px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container grid grid--2">
          <div className="card">
            <div className="card__icon">
              <Icon name="globe" />
            </div>
            <h2 style={{ fontSize: "1.4rem" }}>Our Vision</h2>
            <p>
              To lead the diamond tools industry through innovation and excellence, setting global benchmarks in quality
              and sustainability.
            </p>
          </div>
          <div className="card">
            <div className="card__icon">
              <Icon name="diamond" />
            </div>
            <h2 style={{ fontSize: "1.4rem" }}>Our Mission</h2>
            <p>
              Dedicated to crafting superior diamond tools, we aim to exceed customer expectations with unmatched quality,
              innovation and service.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Our Commitment to You" title="Why businesses choose Vishwa Engineering" center />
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

      <section className="section section--dark">
        <div className="container">
          <SectionHead eyebrow="Client Reviews" title="What people think about us" center />
          <div className="grid grid--3">
            {testimonials.slice(0, 3).map((t) => (
              <figure className="tcard" key={t.name}>
                <div className="tcard__stars" aria-hidden="true">&ldquo;</div>
                <blockquote>
                  <p style={{ margin: 0 }}>“{t.quote}”</p>
                </blockquote>
                <figcaption>
                  <span className="tcard__avatar" aria-hidden="true">{t.name.charAt(0)}</span>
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

      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="container">
          <SectionHead eyebrow="Our Valuable Clients" title="Trusted by leading businesses" center />
          <ul className="clients" style={{ padding: 0, margin: 0 }}>
            {clients.map((c) => (
              <li key={c.name}>
                <Image src={c.logo} alt={`${c.name} – client of Vishwa Engineering`} width={140} height={56} style={{ objectFit: "contain" }} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
