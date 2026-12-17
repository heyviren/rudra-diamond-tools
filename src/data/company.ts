export const testimonials = [
  { quote: "I've been using Vishwa Engineering's Diamond Sieves for my jewellery business, and the quality is exceptional. They've become an indispensable part of my toolkit.", name: "Nikhil Mistry", place: "Surat" },
  { quote: "The Diamond Loupe from Vishwa Engineering is by far the best in the market. Its clarity and magnification are unmatched.", name: "Yogesh Karkar", place: "Navsari" },
  { quote: "I highly recommend Vishwa Engineering's Diamond Tweezers. They offer unmatched precision and ease of use.", name: "Ajay Vishwakarma", place: "Uttar Pradesh" },
  { quote: "The Ring Sizer and Ring Stick I purchased are innovative and user-friendly. They have streamlined my workflow remarkably.", name: "Srinath Reddy", place: "Hyderabad" },
  { quote: "The Diamond Tripod from Vishwa Engineering is both reliable and durable. It has significantly improved the precision of my work.", name: "Hasmukhbhai", place: "Ahmedabad" },
  { quote: "Not only are their products top-notch, but the customer service at Vishwa Engineering is outstanding. They truly go the extra mile.", name: "Rahul Chaudhari", place: "Jaipur" },
];

export const clients = [
  { name: "A-One", logo: "/images/clients/a-one.jpg" },
  { name: "Moon", logo: "/images/clients/moon.jpg" },
  { name: "Pragati", logo: "/images/clients/pragati.jpg" },
  { name: "SJAP", logo: "/images/clients/sjap.jpg" },
  { name: "Air", logo: "/images/clients/air.jpg" },
];

export const commitments = [
  { icon: "quality", title: "Premium Quality Products", text: "Every product is checked to meet the highest standards of quality and performance." },
  { icon: "price", title: "Competitive Pricing", text: "Factory-direct prices without compromising on quality, so you get real value." },
  { icon: "package", title: "Secure Packaging", text: "Each order is packed with care for safe delivery across India and overseas." },
  { icon: "range", title: "Diverse Range", text: "A wide portfolio of sorting, inspection, handling and sizing tools for every bench." },
  { icon: "client", title: "Client Satisfaction", text: "Your satisfaction drives us — we aim to meet and exceed expectations every time." },
  { icon: "truck", title: "Timely Delivery", text: "We value your time and dispatch orders promptly, every time." },
] as const;

export const homeFaqs = [
  { q: "Who manufactures Rudra Diamond Tools?", a: "Rudra Diamond Tools are manufactured by Vishwa Engineering, a manufacturer, exporter and supplier of diamond tools founded in 1995 in Navsari, Gujarat, India." },
  { q: "Which diamond tools do you manufacture?", a: "We manufacture diamond sieves, diamond flat sieves, sieve stands, washing jars, loupes, eye glasses, tripods, tweezers, diamond holders, ring sizers, ring sticks and mobile stands." },
  { q: "Do you supply in bulk and export outside India?", a: "Yes. We supply jewellers, traders and diamond units across India and export to international buyers. Contact us for bulk pricing and shipping." },
  { q: "Can I buy Rudra products online?", a: "Yes. Several Rudra products are available on our Amazon store, and you can order directly from us by phone, WhatsApp or email for bulk and custom requirements." },
  { q: "Do you offer laser marking and engraving?", a: "Yes. Vishwa Engineering offers laser engraving, laser marking and laser marking job works for jewellery and industrial customers." },
];

/* ------------------------------------------------------------------ */
/* Export / international buyer content                                */
/* ------------------------------------------------------------------ */

export const globalReasons = [
  { icon: "factory", title: "Direct from the manufacturer", text: "Buy straight from our Navsari workshop — no traders in between, so you get factory pricing and a direct line to the people who make your tools." },
  { icon: "file", title: "Registered exporter", text: "GST-registered Indian company holding a DGFT Import Export Code (IEC), so every shipment leaves with proper commercial invoicing and export paperwork." },
  { icon: "laser", title: "OEM & private label", text: "In-house laser marking lets us engrave your logo, brand or part numbers on sieves, tweezers and loupes for your own private-label range." },
  { icon: "quality", title: "Checked before dispatch", text: "Every piece is inspected for finish, mesh accuracy and function before it is packed — the same standard we have kept since 1995." },
  { icon: "package", title: "Export-grade packaging", text: "Tools are individually protected and carton-packed for long-distance freight and courier handling, so they arrive bench-ready." },
  { icon: "globe", title: "Clear, fast communication", text: "Quotations and updates in English by email or WhatsApp, with photos of your order before it ships." },
] as const;

export const exportSteps = [
  { title: "Send your requirement", text: "Share the products, sizes, quantities and destination country using the enquiry form, email or WhatsApp." },
  { title: "Receive a quotation", text: "We reply with pricing, packing details and lead time. Samples can be arranged for new buyers." },
  { title: "Confirm your order", text: "Approve the proforma invoice and any branding or customisation, such as laser-marked logos." },
  { title: "Manufacturing & quality check", text: "Your order is made in our workshop and every piece is inspected before packing. Photos are shared on request." },
  { title: "Export packing & documents", text: "Goods are packed for international transit and shipped with a commercial invoice, packing list and the documents your country requires." },
  { title: "Dispatch & tracking", text: "We hand over to your chosen courier or freight forwarder and share tracking details until delivery." },
] as const;

/** Countries Rudra tools have already been exported to (add more as you ship). */
export const exportCountries = [
  { name: "Thailand", flag: "🇹🇭", code: "TH" },
  { name: "Russia", flag: "🇷🇺", code: "RU" },
] as const;

/** Countries shown in "shipped worldwide". `current: true` = markets we already export to. */
export const exportMarkets = [
  { name: "Thailand", flag: "🇹🇭", current: true },
  { name: "Russia", flag: "🇷🇺", current: true },
  { name: "Belgium", flag: "🇧🇪" },
  { name: "UAE", flag: "🇦🇪" },
  { name: "Hong Kong", flag: "🇭🇰" },
  { name: "Israel", flag: "🇮🇱" },
  { name: "USA", flag: "🇺🇸" },
  { name: "United Kingdom", flag: "🇬🇧" },
] as const;

export const exportFaqs = [
  { q: "Do you export diamond tools outside India?", a: "Yes. Vishwa Engineering is a registered exporter with an Import Export Code (IEC). We already export to buyers in Thailand and Russia, and supply diamond sieves, loupes, tweezers, ring sizers and other tools to any country on request." },
  { q: "What is the minimum order quantity for wholesale or export?", a: "It depends on the product and any customisation. Tell us the items and quantities you need and we will confirm the minimum quantity and best price in our quotation." },
  { q: "Can you put our brand or logo on the tools (OEM / private label)?", a: "Yes. With in-house laser marking we can engrave your logo, brand name or codes on suitable tools such as sieves, tweezers and loupes for private-label supply." },
  { q: "How are international orders shipped?", a: "We pack each order for international transit and ship through courier or air/sea freight as agreed, or hand over to your own freight forwarder. Shipping terms and costs are confirmed in the quotation." },
  { q: "Which documents come with an export shipment?", a: "Each export shipment is sent with a commercial invoice and packing list. Other documents your country requires, such as a certificate of origin, can be arranged on request." },
  { q: "Can I get samples before placing a bulk order?", a: "Yes, samples can be arranged for new buyers so you can check quality before ordering in bulk. Contact us with the products you want to evaluate." },
];
