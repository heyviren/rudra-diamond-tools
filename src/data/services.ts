import type { Faq } from "./products";

export interface Service {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  summary: string;
  intro: string;
  image: { src: string; alt: string };
  highlights: { title: string; text: string }[];
  offerings: { title: string; text: string }[];
  industries: string[];
  materials: string[];
  faqs: Faq[];
}

export const services: Service[] = [
  {
    slug: "laser-engraving-service",
    name: "Laser Engraving Service",
    metaTitle: "Laser Engraving Service in Navsari, Gujarat | Vishwa Engineering",
    metaDescription:
      "Precision laser engraving on metal, plastic, wood, glass and acrylic by Vishwa Engineering, Navsari. Custom designs, logos and text for single items or bulk orders.",
    keywords: ["laser engraving service", "laser engraving Navsari", "laser engraving Gujarat", "custom laser engraving", "metal engraving"],
    summary:
      "Finely detailed, permanent engravings on metals, plastics, wood, glass and acrylic — from single pieces to bulk runs.",
    intro:
      "Vishwa Engineering offers professional laser engraving services, combining modern laser technology with skilled craftsmanship to produce finely detailed, precise engravings on a wide variety of materials.",
    image: { src: "/images/services/laser-engraving-service.webp", alt: "Laser engraving service at Vishwa Engineering, Navsari" },
    highlights: [
      { title: "Quality commitment", text: "Every engraving is checked against our standards for precision and finish." },
      { title: "Customisation", text: "We work closely with you to bring your artwork, logo or text to life." },
    ],
    offerings: [
      { title: "Custom laser engraving", text: "Personalised designs, text and images on a wide range of products and materials." },
      { title: "Versatile materials", text: "Metals, plastics, wood, glass, acrylic and more for a diverse range of applications." },
      { title: "Precision and detail", text: "Advanced laser technology engraves even intricate designs with high clarity." },
      { title: "Bulk and individual orders", text: "From a single item to a large batch, every order is handled with equal care." },
    ],
    industries: ["Corporate & promotional merchandise", "Industrial manufacturing & engineering", "Jewellery & fashion", "Home décor & furnishings", "Awards & trophies"],
    materials: ["Metals", "Plastics", "Wood", "Glass", "Acrylic"],
    faqs: [
      { q: "What materials can you laser engrave?", a: "We engrave metals, plastics, wood, glass, acrylic and more. Share your material with us and we will confirm suitability." },
      { q: "Do you accept single-piece orders?", a: "Yes. We handle everything from single personalised items to large production batches." },
      { q: "How do I get a quotation?", a: "Send your artwork, material and quantity by phone, WhatsApp or email and we will reply with a quotation." },
    ],
  },
  {
    slug: "laser-marking-service",
    name: "Laser Marking Service",
    metaTitle: "Laser Marking Service for Jewellery & Industry | Vishwa Engineering",
    metaDescription:
      "Laser marking on gold, silver, platinum, stainless steel, aluminium and titanium. Logos, serial numbers and barcodes with high precision by Vishwa Engineering, Gujarat.",
    keywords: ["laser marking service", "jewellery laser marking", "gold laser marking", "serial number marking", "laser marking Gujarat"],
    summary:
      "High-precision marking of logos, serial numbers and barcodes on precious and industrial metals, plastics and ceramics.",
    intro:
      "At Vishwa Engineering we provide high-precision laser marking using modern equipment. Our service is tailored to the needs of the jewellery, manufacturing and engineering sectors.",
    image: { src: "/images/services/laser-marking-service.webp", alt: "Laser marking service for jewellery and industrial parts" },
    highlights: [
      { title: "Quality commitment", text: "Each piece is marked to strict standards for accuracy and legibility." },
      { title: "Eco-friendly process", text: "Laser marking uses no chemicals and produces minimal waste." },
    ],
    offerings: [
      { title: "Custom laser marking", text: "Unique designs, logos, serial numbers and barcodes on metals, plastics and ceramics." },
      { title: "High-precision marking", text: "Suitable for intricate designs and fine detail work." },
      { title: "Batch production marking", text: "Large production runs with consistent quality and quick turnaround." },
      { title: "Material compatibility", text: "Gold, silver, platinum, stainless steel, aluminium, titanium and more." },
    ],
    industries: ["Jewellery design & manufacturing", "Automotive components", "Aerospace parts", "Medical equipment", "Electronics manufacturing"],
    materials: ["Gold", "Silver", "Platinum", "Stainless steel", "Aluminium", "Titanium", "Plastics", "Ceramics"],
    faqs: [
      { q: "Can you laser mark gold and silver jewellery?", a: "Yes. We mark gold, silver and platinum, including logos, identification text and serial numbers." },
      { q: "Do you handle batch production?", a: "Yes. We take on large batch runs with consistent quality and quick turnaround." },
    ],
  },
  {
    slug: "laser-marking-job-works",
    name: "Laser Marking Job Works",
    metaTitle: "Laser Marking Job Work for Custom Parts | Vishwa Engineering",
    metaDescription:
      "Laser marking job work for permanent, durable part identification — QR codes, barcodes, serial numbers and logos on metals, plastics, ceramics and glass.",
    keywords: ["laser marking job work", "laser marking job works", "QR code laser marking", "part marking service", "industrial laser marking"],
    summary:
      "Permanent, wear-free job-work marking of QR codes, barcodes, serials and logos for industrial and commercial parts.",
    intro:
      "Vishwa Engineering's laser marking job works cater to a variety of industrial and commercial needs, delivering permanent, precise and high-quality marking for a wide range of materials and products.",
    image: { src: "/images/services/laser-marking-job-works.webp", alt: "Laser marking job works on industrial parts" },
    highlights: [
      { title: "Non-contact process", text: "A wear-free, efficient method that minimises waste and environmental impact." },
      { title: "Expert consultation", text: "Our team helps you choose the right marking solution for your application." },
    ],
    offerings: [
      { title: "Advanced laser technology", text: "Precise, permanent markings for industrial and artistic applications." },
      { title: "Wide range of materials", text: "Effective on metals, plastics, ceramics, glass and more." },
      { title: "Customisable markings", text: "Intricate patterns, alphanumeric serials, logos, barcodes and QR codes." },
      { title: "Durable results", text: "Marks that withstand harsh environments and stay legible over time." },
    ],
    industries: ["Automotive", "Aerospace", "Electronics", "Medical devices", "Tooling", "Promotional merchandise"],
    materials: ["Metals", "Plastics", "Ceramics", "Glass"],
    faqs: [
      { q: "What information do you need for a job-work quote?", a: "Send your artwork or marking content, the part material and the quantity. Samples help us confirm the best settings." },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
