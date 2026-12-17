import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { ServiceCard } from "@/components/ServiceCard";
import { services } from "@/data/services";
import { buildMetadata, itemListJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Laser Marking & Engraving Services | Vishwa Engineering, Navsari",
  description:
    "Professional laser engraving, laser marking and laser marking job works by Vishwa Engineering, Navsari, Gujarat. Precise, permanent marking for jewellery and industrial parts.",
  path: "/services/",
  keywords: ["laser marking service", "laser engraving service", "laser marking job work", "laser marking Navsari", "laser engraving Gujarat"],
  image: "/images/services/laser-marking-service.webp",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={itemListJsonLd("Vishwa Engineering – Services", services.map((s) => ({ name: s.name, path: `/service/${s.slug}/` })))} />
      <PageHero
        title="Laser Marking & Engraving Services"
        intro="Modern laser technology and skilled craftsmanship for precise, permanent marking on metals, plastics, ceramics, glass and more."
        crumbs={[{ name: "Services", path: "/services/" }]}
      />
      <section className="section">
        <div className="container grid grid--3">
          {services.map((s) => (
            <ServiceCard key={s.slug} service={s} headingLevel={2} />
          ))}
        </div>
      </section>
      <CtaBand title="Have artwork ready?" text="Send your design, material and quantity — we'll reply with a quotation and turnaround time." />
    </>
  );
}
