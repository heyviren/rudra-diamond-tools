/**
 * Single source of truth for company details (NAP: Name, Address, Phone).
 * Consistent NAP across the site and structured data is a local-SEO signal.
 */
export const site = {
  url: "https://rudradiamondtools.com",
  name: "Rudra Diamond Tools",
  legalName: "Vishwa Engineering",
  brand: "Rudra",
  tagline: "Where Precision Meets Innovation",
  description:
    "Rudra Diamond Tools by Vishwa Engineering manufactures diamond sieves, loupes, tweezers, ring sizers and grading tools in Navsari, Gujarat, India, for jewellers and gem professionals since 1995.",
  foundingYear: 1995,
  gstin: "24ANYPP8689F1ZY",
  /** Import Export Code (DGFT) */
  iec: "ANYPP8689F",
  /** MSME Udyam Registration Number (Govt. of India) */
  udyam: "UDYAM-GJ-16-0043703",
  /** Member of the Engineering Export Promotion Council of India */
  eepc: "EEPC India Member",
  email: "sales@rudradiamondtools.com",
  phones: [
    { display: "+91 98259 07401", tel: "+919825907401" },
    { display: "+91 93759 56655", tel: "+919375956655" },
  ],
  whatsapp: "919825907401",
  workshop: {
    label: "Workshop",
    street: "Near Railway Station, Kadoli Road, Maroli",
    city: "Navsari",
    region: "Gujarat",
    postalCode: "396436",
    country: "IN",
    countryName: "India",
  },
  office: {
    label: "Office",
    street: "301, Gokul Flats, Near Jay Shankar Party Plot, Lunsikui",
    city: "Navsari",
    region: "Gujarat",
    postalCode: "396445",
    country: "IN",
    countryName: "India",
  },
  mapsUrl: "https://maps.app.goo.gl/4jndKSAQSeH86kUb8",
  amazonStore: "https://amzn.to/48WqgWi",
  brochure: "/docs/vishwa-engineering-brochure.pdf",
  social: {
    facebook: "https://www.facebook.com/vishwaaengineeringg",
    instagram: "https://www.instagram.com/vishwaaengg/",
    instagramRudra: "https://www.instagram.com/_rudra_diamond_tools/",
  },
  logo: "/images/rudra-logo.png",
} as const;

export interface Address {
  label: string;
  street: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
  countryName: string;
}

export const formatAddress = (a: Address) =>
  `${a.street}, ${a.city}, ${a.region} - ${a.postalCode}, ${a.countryName}`;

export const absoluteUrl = (path = "/") =>
  `${site.url}${path.startsWith("/") ? path : `/${path}`}`;

export const nav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us/" },
  { label: "Products", href: "/products/" },
  { label: "Services", href: "/services/" },
  { label: "Global Buyers", href: "/export/" },
  { label: "Contact Us", href: "/contact-us/" },
] as const;
