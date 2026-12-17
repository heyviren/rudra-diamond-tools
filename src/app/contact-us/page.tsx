import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Icon, WhatsAppIcon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl, formatAddress, site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Contact Rudra Diamond Tools | Vishwa Engineering, Navsari",
  description:
    "Contact Vishwa Engineering in Navsari, Gujarat for Rudra diamond sieves, gemstone tools, laser marking, product details and quotations. Call +91 98259 07401.",
  path: "/contact-us/",
  keywords: ["contact Rudra diamond tools", "Vishwa Engineering contact", "diamond tools quotation", "diamond sieve price"],
});

export default function ContactPage() {
  const mapQuery = encodeURIComponent(`Vishwa Engineering, ${formatAddress(site.workshop)}`);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: absoluteUrl("/contact-us/"),
          name: "Contact Rudra Diamond Tools",
          about: { "@id": `${site.url}/#organization` },
        }}
      />
      <PageHero
        title="Contact Us"
        intro="Questions, bulk orders or a quotation? Reach our team by phone, WhatsApp or email — or send an enquiry below."
        crumbs={[{ name: "Contact Us", path: "/contact-us/" }]}
      />

      <section className="section">
        <div className="container contact-grid">
          <div>
            <div className="info-card">
              <div className="card__icon" style={{ margin: 0 }}>
                <Icon name="factory" />
              </div>
              <div>
                <h2>Workshop</h2>
                <address>{formatAddress(site.workshop)}</address>
              </div>
            </div>
            <div className="info-card">
              <div className="card__icon" style={{ margin: 0 }}>
                <Icon name="pin" />
              </div>
              <div>
                <h2>Office</h2>
                <address>{formatAddress(site.office)}</address>
              </div>
            </div>
            <div className="info-card">
              <div className="card__icon" style={{ margin: 0 }}>
                <Icon name="phone" />
              </div>
              <div>
                <h2>Phone</h2>
                <p>
                  {site.phones.map((p, i) => (
                    <span key={p.tel}>
                      {i > 0 && ", "}
                      <a href={`tel:${p.tel}`}>{p.display}</a>
                    </span>
                  ))}
                </p>
              </div>
            </div>
            <div className="info-card">
              <div className="card__icon" style={{ margin: 0 }}>
                <Icon name="mail" />
              </div>
              <div>
                <h2>Email</h2>
                <p>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </p>
              </div>
            </div>
            <div className="info-card">
              <div className="card__icon" style={{ margin: 0, background: "#e7f9ee", color: "#1da851" }}>
                <WhatsAppIcon width={24} height={24} />
              </div>
              <div>
                <h2>WhatsApp</h2>
                <p>
                  <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener">
                    Chat with us instantly
                  </a>
                </p>
              </div>
            </div>
            <p className="muted" style={{ marginTop: "1rem", fontSize: "0.9rem" }}>
              GSTIN: {site.gstin}
              <br />
              IEC (Import Export Code): {site.iec}
              <br />
              MSME Udyam: {site.udyam}
              <br />
              Member, EEPC India
            </p>
          </div>

          <ContactForm />
        </div>
      </section>

      <section className="section section--soft" style={{ paddingTop: "3rem" }} aria-label="Map">
        <div className="container">
          <iframe
            className="map"
            title="Map – Vishwa Engineering workshop, Maroli, Navsari"
            src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <p style={{ marginTop: "1rem" }}>
            <a href={site.mapsUrl} target="_blank" rel="noopener">
              Open in Google Maps →
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
