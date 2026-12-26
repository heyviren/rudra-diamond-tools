export type ProductCategory =
  | "Sorting & Grading"
  | "Inspection & Magnification"
  | "Stone Handling"
  | "Ring Sizing"
  | "Accessories";

export interface ProductImage {
  src: string;
  alt: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface Product {
  slug: string;
  name: string;
  shortName: string;
  category: ProductCategory;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  summary: string;
  intro: string;
  features: string[];
  sections: { heading: string; paragraphs: string[] }[];
  audience: string[];
  images: ProductImage[];
  amazon?: string;
  faqs: Faq[];
  /** Reference charts from the printed catalogue shown on the page. */
  charts?: "round-sieve" | "flat-sieve";
}

const img = (file: string, alt: string): ProductImage => ({
  src: `/images/products/${file}`,
  alt,
});

export const products: Product[] = [
  {
    slug: "diamond-sieve",
    name: "Rudra Diamond Sieve",
    shortName: "Diamond Sieve",
    category: "Sorting & Grading",
    metaTitle: "Diamond Sieve & Size Chart (mm) | Rudra Diamond Tools",
    metaDescription:
      "Rudra stainless steel diamond sieves with a full size chart: plate numbers 000000 to 50 (0.60 to 10.50 mm), stones per carat and plate sets. Made in India.",
    keywords: ["diamond sieve", "diamond sieves manufacturer", "diamond sieve set", "stainless steel diamond sieve", "diamond sorting sieve India", "diamond sieve size chart", "diamond sieve plate sizes mm", "stones per carat chart"],
    summary: "Stackable stainless steel sieves with precision mesh for size-based sorting of rough, cut and polished stones.",
    intro:
      "The Rudra diamond sieve helps professionals sort rough, cut and polished stones by size. Its stainless steel mesh supports a consistent grading process in jewellery workshops and gem labs, and the stackable design keeps a complete set together on the bench.",
    features: [
      "Stainless steel body built for daily workshop use",
      "Precision mesh supports accurate size-based sorting",
      "Suitable for rough, cut and polished stones",
      "Stackable design keeps the set organised and saves bench space",
    ],
    sections: [
      {
        heading: "Sort stones step by step",
        paragraphs: [
          "Choose the mesh that suits your sorting task and place it on a steady, clean surface. Add the stones carefully and follow your usual grading steps, handling each sample with care as it moves through the process.",
          "Review the stones in each size group and keep the work area tidy so results are easy to track. For repeat jobs, use the same sequence each time — this routine helps staff compare size groups and share results with colleagues.",
        ],
      },
      {
        heading: "Care and maintenance",
        paragraphs: [
          "Never force stones through the mesh. After sorting, remove the stones and check the mesh for residue, then clean and dry the sieve before storing it. These steps keep your equipment accurate and ready for the next job.",
        ],
      },
      {
        heading: "Reading the diamond sieve size chart",
        paragraphs: [
          "Every Rudra sieve plate carries a plate number, and each number stands for one hole size in millimetres. The chart below runs from plate 000000 (0.60 mm) to plate 20 (4.50 mm), with quarter and eighth steps in between, and larger plates continue from 20.5 (4.60 mm) up to 50 (10.50 mm).",
          "Plates are grouped into assorting sets 1 to 5. Set 1 holds the full and half numbers from 0000 to 20. Sets 2 to 4 add the in-between quarter and eighth sizes, and Set 5 adds the smallest plates, so Set 5 covers all 143 plates up to number 20. Choose the set that matches how finely you need to separate stones.",
        ],
      },
    ],
    audience: ["Jewellery workshops", "Gem laboratories", "Diamond traders", "Diamond manufacturing units"],
    images: [
      img("rudra-diamond-sieve-3-r.webp", "Rudra stainless steel diamond sieve set with mesh plates"),
      img("rudra-diamond-sieve-1-r.webp", "Close-up of a Rudra 1.45 mm diamond sieve plate with precision mesh"),
      img("rudra-diamond-sieve-2-r.webp", "Stack of Rudra diamond sieves with a mesh plate for stone size sorting"),
    ],
    amazon: "https://amzn.to/3SSGINl",
    charts: "round-sieve",
    faqs: [
      { q: "What is a diamond sieve used for?", a: "A diamond sieve sorts rough, cut and polished diamonds into size groups using precision-perforated mesh plates. It is a standard tool in diamond manufacturing, trading and gem labs." },
      { q: "Are Rudra diamond sieves made of stainless steel?", a: "Yes. Rudra diamond sieves are manufactured by Vishwa Engineering in Navsari, Gujarat, using a stainless steel body for regular professional use." },
      { q: "Can I order a specific mesh size?", a: "Yes. Contact Vishwa Engineering with the mesh sizes you need and we will confirm availability and share a quotation." },
      { q: "What sizes do Rudra diamond sieve plates come in?", a: "Plates run from number 000000 at 0.60 mm to number 20 at 4.50 mm, with quarter and eighth steps in between, and larger plates go from 20.5 (4.60 mm) up to 50 (10.50 mm). The full chart is on this page." },
      { q: "How many stones per carat does each plate size hold?", a: "As a guide, plate 00 sorts stones of about 230 per carat and plate 20 about 3 per carat. The stones-per-carat table on this page lists every plate. Actual counts vary with cut and proportions." },
      { q: "Which sieve plate set should I choose?", a: "Set 1 covers the full and half numbers from 0000 to 20 and suits general sorting. Sets 2 to 4 add quarter and eighth sizes for finer separation, and Set 5 adds the smallest plates for all 143. Tell us how you sort and we will recommend a set." },
    ],
  },
  {
    slug: "diamond-sieves-stand",
    name: "Rudra Diamond Sieves Stand",
    shortName: "Diamond Sieves Stand",
    category: "Sorting & Grading",
    metaTitle: "Diamond Sieves Stand for Organised Grading | Rudra Tools",
    metaDescription:
      "Rudra diamond sieves stand organises grading sieves for a stable, accessible workflow in jewellery workshops, gem labs and diamond sorting areas.",
    keywords: ["diamond sieves stand", "sieve stand", "diamond sieve holder", "diamond grading accessories"],
    summary: "A sturdy metal stand that keeps your full sieve set supported, organised and within reach during grading.",
    intro:
      "The Rudra diamond sieves stand keeps grading sieves supported and organised during diamond sorting. A stable, accessible setup makes it easier for jewellers and gem professionals to reach the sieve they need while working through a grading task.",
    features: [
      "Provides an organised place for diamond sieves during use",
      "Designed for a stable working setup",
      "Metal construction for regular professional use",
      "Keeps tools accessible at the bench or grading station",
    ],
    sections: [
      {
        heading: "Organising a grading workspace",
        paragraphs: [
          "Keeping frequently used tools in a consistent place makes sorting work easier to manage. Position the stand where the sieves can be reached comfortably and arrange the set in the order that suits your workflow.",
          "A stable arrangement also reduces interruptions. Before starting, check that the stand is positioned securely and the sieves are supported as intended. Confirm compatibility with your sieve sizes before ordering if your setup uses a particular format.",
        ],
      },
      {
        heading: "Why use a stand for your sieves",
        paragraphs: [
          "Sorting usually means moving between several plate sizes in a row. When the set stands in order on the bench, the next sieve is always where you expect it, which saves time and lowers the chance of mixing up plates.",
          "A stand also keeps the plates off the work surface between jobs, so the mesh stays clean and protected. Pair it with a Rudra diamond sieve set and a washing jar for a complete sorting station.",
        ],
      },
    ],
    audience: ["Jewellers", "Gemologists", "Diamond traders", "Sorting departments"],
    images: [
      img("rudra-diamond-sieves-stand-2-r.webp", "Rudra diamond sieves stand for sieve sets"),
      img("rudra-diamond-sieves-stand-3-r.webp", "Metal stand for diamond sieves – side view"),
      img("rudra-diamond-sieves-stand-4-r.webp", "Rudra diamond sieves stand – alternate view"),
      img("rudra-diamond-sieves-stand-1-r.webp", "Rudra sieve stand product photo"),
    ],
    faqs: [
      { q: "Is the sieves stand compatible with all sieve sets?", a: "It is designed for Rudra diamond sieves. If you use a different format, contact us with your sieve dimensions to confirm compatibility." },
      { q: "What is a diamond sieves stand used for?", a: "It holds a set of diamond sieves upright and in order on the bench, so you can reach each plate quickly while sorting stones by size." },
      { q: "Is the stand made of metal?", a: "Yes. The Rudra sieves stand is a metal stand built for regular professional use in workshops and sorting departments." },
      { q: "Can I buy the stand together with a sieve set?", a: "Yes. Many customers order the stand with a Rudra diamond sieve set. Contact us for a combined quotation, including bulk and export orders." },
    ],
  },
  {
    slug: "diamond-washing-jar",
    name: "Rudra Diamond Washing Jar",
    shortName: "Diamond Washing Jar",
    category: "Stone Handling",
    metaTitle: "Diamond Washing Jar for Gemstones | Rudra Diamond Tools",
    metaDescription:
      "Rudra diamond washing jar: a glass jar with a stainless steel lid and mesh basket for cleaning diamonds and gemstones, made for jewellers and gem traders.",
    keywords: ["diamond washing jar", "diamond washing cup", "gemstone cleaning cup", "glass diamond washing jar"],
    summary: "A glass washing jar with a stainless steel lid and mesh basket that keeps small stones together safely during cleaning.",
    intro:
      "The Rudra diamond washing jar is a glass jar with a stainless steel lid and a removable stainless steel mesh basket for cleaning diamonds and gemstones. The basket keeps small stones together during cleaning and lifts out when you are done.",
    features: [
      "Clear glass jar with a stainless steel lid",
      "Removable stainless steel mesh basket holds small stones during cleaning",
      "Useful for jewellers, gemologists and diamond traders",
      "Easy to rinse, dry and store between jobs",
    ],
    sections: [
      {
        heading: "Use the jar with care",
        paragraphs: [
          "Check the stones and choose a suitable cleaning method before you begin. Place only the items you intend to clean into the basket, keep the work area clear and use a stable surface.",
          "Cleaning needs vary between stones, so confirm that your method suits each gemstone and avoid unapproved chemicals or temperatures. After cleaning, check each stone and return it to the right tray, keeping different lots separate.",
        ],
      },
      {
        heading: "Why a mesh basket helps",
        paragraphs: [
          "Small stones are easy to lose during rinsing. The removable stainless steel mesh basket keeps a lot together while liquid flows around the stones, and you lift the whole basket out when cleaning is done instead of pouring the stones out.",
          "The clear glass lets you see the stones throughout, and the stainless steel lid closes the jar between uses. Keep one jar per lot or client so different parcels never mix.",
        ],
      },
    ],
    audience: ["Jewellery workshops", "Gem traders", "Retail jewellers", "Diamond offices"],
    images: [
      img("rudra-diamond-washing-jar-1-r.webp", "Rudra diamond washing jar – glass jar with stainless steel lid and mesh basket"),
      img("rudra-diamond-washing-jar-4-r.webp", "Rudra diamond washing jar open, showing the removable stainless steel mesh basket"),
      img("rudra-diamond-washing-jar-2-r.webp", "Rudra diamond washing jar box packaging"),
    ],
    amazon: "https://amzn.to/3IgHIpC",
    faqs: [
      { q: "What is a diamond washing jar made of?", a: "The jar is glass. The lid and the removable mesh basket inside are stainless steel." },
      { q: "What is a diamond washing jar used for?", a: "It is used to clean diamonds and gemstones. Stones sit in a removable mesh basket inside the jar, so they stay together and are easy to lift out after cleaning." },
      { q: "Is the mesh basket removable?", a: "Yes. The stainless steel mesh basket lifts out of the glass jar, so you can remove all the stones at once." },
      { q: "Is the washing jar the same as a diamond washing cup?", a: "Yes. Some buyers call it a diamond washing cup. The Rudra version is a glass jar with a stainless steel lid and mesh basket." },
      { q: "Where can I buy a single washing jar?", a: "Single pieces are available on our Amazon store. For wholesale, export or private-label orders, contact Vishwa Engineering directly." },
    ],
  },
  {
    slug: "diamond-loupe",
    name: "Rudra Diamond Loupe",
    shortName: "Diamond Loupe",
    category: "Inspection & Magnification",
    metaTitle: "Diamond Loupe for Gemstone Inspection | Rudra Tools",
    metaDescription:
      "Rudra diamond loupe for close inspection of diamonds and gemstones by jewellers, gemologists and diamond professionals. Compact and portable.",
    keywords: ["diamond loupe", "jewellers loupe", "gemstone loupe", "diamond magnifier", "loupe for diamond inspection"],
    summary: "A compact, portable loupe for clear close-up inspection of diamonds and gemstones.",
    intro:
      "The Rudra diamond loupe is a compact inspection tool for jewellers and gem professionals who need to examine diamonds and gemstones closely. It supports visual checks during grading, sorting, buying and jewellery work.",
    features: [
      "Designed for close visual inspection of gemstones",
      "Compact format for the workbench or on-the-go review",
      "Useful for jewellers, gemologists and diamond traders",
    ],
    sections: [
      {
        heading: "Using a loupe for gem inspection",
        paragraphs: [
          "Hold the stone securely and bring the loupe into position without rushing. Check the stone from more than one angle and note the visible characteristics that matter for the task.",
          "Keep the lens and gemstone clean and avoid touching the viewing surface. A stable light source and a consistent routine make observations easier to compare. A loupe supports an initial visual examination but does not replace a formal grading report.",
        ],
      },
      {
        heading: "Choosing a loupe for diamonds",
        paragraphs: [
          "A diamond loupe should be small enough to carry and comfortable to hold close to the eye for long inspections. Look for a clear lens, a steady grip and a case or cover that protects the lens between uses.",
          "Use the loupe with good, even lighting and a pair of diamond tweezers or a diamond holder, so you can turn the stone without touching it. This combination makes it easier to check the same features on every stone.",
        ],
      },
    ],
    audience: ["Retail jewellers", "Gem laboratories", "Diamond traders", "Jewellery manufacturers"],
    images: [
      img("rudra-diamond-loupe-4-r.webp", "Rudra diamond loupe for gemstone inspection"),
      img("rudra-diamond-loupe-3-r.webp", "Rudra diamond loupe – alternate view"),
      img("rudra-diamond-loupe-2-r.webp", "Rudra jewellers loupe – lens close-up"),
      img("rudra-diamond-loupe-1-r.webp", "Diamond loupe product photo"),
    ],
    amazon: "https://amzn.to/3Tags2w",
    faqs: [
      { q: "What is a diamond loupe used for?", a: "A diamond loupe is a small magnifier used by jewellers and gemologists to inspect a stone's clarity, inclusions, cut and finish up close." },
      { q: "Does a loupe replace a grading certificate?", a: "No. A loupe helps with an initial visual examination. For valuation, authenticity or formal grading, consult a qualified professional and an applicable laboratory report." },
      { q: "How do I hold a diamond loupe correctly?", a: "Hold the loupe close to your eye and bring the stone towards it until it comes into focus, rather than moving the loupe towards the stone. Brace your hands together for a steadier view." },
      { q: "What can I check with a diamond loupe?", a: "A loupe helps you look at visible inclusions, surface marks, facet finish and the general cut of a stone during an initial visual check." },
      { q: "Do you supply diamond loupes in bulk?", a: "Yes. Vishwa Engineering supplies Rudra loupes in bulk across India and for export, and can add your logo by laser marking for private-label orders." },
    ],
  },
  {
    slug: "diamond-eye-glass",
    name: "Rudra Diamond Eye Glass",
    shortName: "Diamond Eye Glass",
    category: "Inspection & Magnification",
    metaTitle: "Diamond Eye Glass for Gem Inspection | Rudra Tools",
    metaDescription:
      "Rudra diamond eye glass helps jewellers and gem professionals inspect diamonds and gemstones closely during grading, sorting and quality checks.",
    keywords: ["diamond eye glass", "eye glass magnifier", "gem inspection eye glass", "jeweller eye glass"],
    summary: "Clear, distortion-free magnification in a lightweight, ergonomic eye glass.",
    intro:
      "The Rudra Diamond Eye Glass is an essential tool for professionals in the diamond and gemstone industry. Engineered for clarity, it allows detailed examination of diamonds so inclusions, cut and finish can be inspected thoroughly.",
    features: [
      "Quality optical lens for clear, distortion-free magnification",
      "Available in various magnification strengths",
      "Durable construction for demanding daily use",
      "Lightweight, ergonomic and comfortable to hold",
      "Compact and portable for inspections anywhere",
    ],
    sections: [
      {
        heading: "Applications",
        paragraphs: [
          "Diamond grading: examine stones while assessing cut, clarity, colour and carat weight. Jewellery manufacturing: inspect diamonds and gemstones during setting and finishing. Gemological work: support detailed analysis in labs and appraisal desks.",
        ],
      },
      {
        heading: "Choosing the right eye glass",
        paragraphs: [
          "The right magnification depends on the work. Lower strengths give a wider view for setting and general checks, and higher strengths help with close study of small details. Many professionals keep more than one strength at the bench.",
          "Comfort matters for long inspection sessions. A lightweight, well-balanced eye glass is easier to hold steadily, which gives a clearer and more consistent view of each stone.",
        ],
      },
    ],
    audience: ["Gemologists", "Jewellery manufacturers", "Appraisers", "Diamond traders"],
    images: [
      img("rudra-diamond-eye-glass-1-r.webp", "Rudra diamond eye glass magnifier"),
      img("rudra-diamond-eye-glass-3-r.webp", "Eye glass for diamond grading – side view"),
      img("rudra-diamond-eye-glass-2-r.webp", "Rudra eye glass lens detail"),
      img("rudra-diamond-eye-glass-4-r.webp", "Diamond eye glass product photo"),
    ],
    amazon: "https://amzn.to/3uHvnrD",
    faqs: [
      { q: "Which magnifications are available?", a: "The Rudra Diamond Eye Glass is available in several magnification strengths. Contact us to confirm the options currently in stock." },
      { q: "What is a diamond eye glass?", a: "A diamond eye glass is a magnifying lens that jewellers and gemologists hold close to the eye to examine diamonds and gemstones in detail." },
      { q: "What is the difference between an eye glass and a loupe?", a: "Both magnify a stone for close inspection. The names are often used for similar tools; the best choice depends on the magnification and shape you prefer to work with." },
      { q: "Can I order eye glasses with my company logo?", a: "Yes. Our in-house laser marking lets us engrave your logo for private-label orders. Contact us with your quantity and preferred magnification." },
    ],
  },
  {
    slug: "diamond-tripod",
    name: "Rudra Diamond Tripod",
    shortName: "Diamond Tripod",
    category: "Inspection & Magnification",
    metaTitle: "Diamond Tripod for Gemstone Inspection | Rudra Tools",
    metaDescription:
      "Rudra diamond tripod provides stable, adjustable positioning for examining, grading and sorting gemstones. A durable tool for jewellers and gemologists.",
    keywords: ["diamond tripod", "tripod magnifier", "gem inspection tripod", "diamond grading tripod"],
    summary: "Stable, adjustable support that keeps your viewing tool steady during close inspection.",
    intro:
      "The Rudra diamond tripod supports stable, adjustable positioning during gemstone inspection. Jewellers and gem professionals use it to keep a viewing tool steady while they examine a stone from a consistent angle.",
    features: [
      "Stable support for close, hands-free inspection",
      "Adjustable positioning to suit the task",
      "Useful for jewellers, gemologists and diamond professionals",
    ],
    sections: [
      {
        heading: "Set up for inspection",
        paragraphs: [
          "Place the tripod on a level workbench, position your viewing tool and adjust until the stone is clearly visible. Keep the surface clear so you can move the sample safely.",
          "A stable setup makes it easier to view a stone from the same angle every time — useful when staff need to repeat an inspection or compare features across a batch.",
        ],
      },
      {
        heading: "Where a tripod helps",
        paragraphs: [
          "Holding a viewing tool by hand for long periods is tiring and makes small movements hard to avoid. A tripod holds the tool in place, so both hands stay free to position the stone with tweezers or a holder.",
          "A fixed position is also useful for teams. When everyone inspects from the same set-up, results are easier to compare and inspections are easier to repeat on a batch of stones.",
        ],
      },
    ],
    audience: ["Gem labs", "Jewellery workshops", "Diamond traders"],
    images: [
      img("rudra-diamond-tripod-2-r.webp", "Rudra diamond tripod magnifier stand"),
      img("rudra-diamond-tripod-1-r.webp", "Adjustable tripod for gemstone inspection"),
    ],
    amazon: "https://amzn.to/3OVe90L",
    faqs: [
      { q: "What is a diamond tripod used for?", a: "It holds a viewing tool steady above the work surface, so you can inspect a diamond or gemstone hands-free from a consistent angle." },
      { q: "Is the tripod adjustable?", a: "Yes. The Rudra diamond tripod is adjustable, so you can set the position that suits the stone and the task." },
      { q: "Which tools work well with the tripod?", a: "Many users combine it with a loupe or eye glass and a pair of diamond tweezers or a diamond holder to position the stone." },
      { q: "Where can I buy the diamond tripod?", a: "Single pieces are available on our Amazon store. For bulk, export or private-label orders, contact Vishwa Engineering." },
    ],
  },
  {
    slug: "ring-sizer",
    name: "Rudra Ring Sizer",
    shortName: "Ring Sizer",
    category: "Ring Sizing",
    metaTitle: "Ring Sizer for Accurate Ring Measurement | Rudra Tools",
    metaDescription:
      "Rudra ring sizer for clear, consistent measurements during jewellery fittings, repairs and custom orders. Made for jewellers, retail teams and workshops.",
    keywords: ["ring sizer", "ring size gauge", "finger ring sizer", "ring sizer set for jewellers"],
    summary: "A metal ring sizer set with clear marks for quick, consistent fittings.",
    intro:
      "The Rudra ring sizer helps jewellers check ring sizes during fittings, repairs and custom orders. Clear size marks make readings easy to review with a customer, so staff can discuss comfort and next steps with confidence.",
    features: [
      "Clearly marked sizes for simple reference",
      "Metal construction for regular workshop and retail use",
      "Complete set supports common customer fitting tasks",
    ],
    sections: [
      {
        heading: "Check a ring size",
        paragraphs: [
          "Choose a gauge that gives a useful fit and read the size mark. Comfort matters as much as the number — ask the wearer how it feels, since a wider band or preferred style may affect the final choice.",
          "If a reading seems unclear, repeat the check. For custom orders, record the size and confirm details before production.",
        ],
      },
      {
        heading: "Tips for an accurate fitting",
        paragraphs: [
          "Fingers change size through the day and with temperature, so a reading taken when the hands are very warm or cold can be misleading. If a customer is between sizes, check again a little later before confirming.",
          "Wider bands usually feel tighter than narrow ones of the same size. Ask the customer about the style they plan to wear, and note it with the size on the order.",
        ],
      },
    ],
    audience: ["Jewellery showrooms", "Workshops", "Custom jewellery makers"],
    images: [
      img("rudra-ring-sizer-1-r.webp", "Rudra metal ring sizer set"),
      img("rudra-ring-sizer-2-r.webp", "Ring sizer gauges with size markings"),
      img("rudra-ring-sizer-3-r.webp", "Rudra ring sizer – close-up"),
      img("rudra-ring-sizer-4-r.jpg", "Rudra ring sizer set – alternate view"),
    ],
    amazon: "https://amzn.to/48sTesM",
    faqs: [
      { q: "What is a ring sizer used for?", a: "A ring sizer is a set of marked gauges that jewellers slip onto a finger to find the right ring size during fittings, repairs and custom orders." },
      { q: "What is the difference between a ring sizer and a ring stick?", a: "A ring sizer measures a person's finger. A ring stick (ring mandrel) measures an existing ring. Many jewellers keep both at the counter." },
      { q: "Is the Rudra ring sizer made of metal?", a: "Yes. It is a metal ring sizer set with clear size marks, built for regular use in showrooms and workshops." },
      { q: "Do you supply ring sizers in bulk?", a: "Yes. We supply ring sizers in bulk across India and for export, and single sets are available on our Amazon store." },
    ],
  },
  {
    slug: "ring-stick",
    name: "Rudra Ring Stick",
    shortName: "Ring Stick",
    category: "Ring Sizing",
    metaTitle: "Ring Stick for Accurate Ring Sizing | Rudra Tools",
    metaDescription:
      "Rudra ring stick (ring mandrel) supports clear, reliable ring sizing for jewellers, retail staff and workshop teams handling fittings, repairs and custom orders.",
    keywords: ["ring stick", "ring mandrel", "ring size stick", "ring measuring stick"],
    summary: "A clearly marked ring stick for measuring existing rings at the counter or bench.",
    intro:
      "The Rudra ring stick helps jewellers measure the size of an existing ring during fittings, repairs and custom orders. Clear marks make each reading easy to review with a customer.",
    features: [
      "Clear size marks support routine measuring",
      "Simple format suits retail counters and workbenches",
      "Durable construction for regular professional use",
    ],
    sections: [
      {
        heading: "Measure and discuss fit",
        paragraphs: [
          "Slide the ring onto the stick and read the mark that matches its fit, then explain the result before discussing a repair or new order. For custom work, record the size and confirm the details before production.",
        ],
      },
      {
        heading: "Ring stick or ring sizer?",
        paragraphs: [
          "Use a ring stick when you have the ring itself, for example when a customer brings a ring in for resizing or wants a new ring made to match. Slide the ring on until it stops and read the mark at that point.",
          "When you need the size of a finger instead, use a ring sizer. Keeping both tools at the counter covers every fitting, repair and custom order.",
        ],
      },
    ],
    audience: ["Jewellery retailers", "Repair workshops", "Custom jewellery makers"],
    images: [
      img("rudra-ring-stick-1-r.png", "Rudra ring stick with size markings"),
      img("rudra-ring-stick-2-r.png", "Ring mandrel stick for jewellers"),
      img("rudra-ring-stick-3-r.jpg", "Rudra ring stick – alternate view"),
    ],
    amazon: "https://amzn.to/49LpgkP",
    faqs: [
      { q: "What is a ring stick?", a: "A ring stick, also called a ring mandrel, is a tapered stick with size marks. You slide an existing ring onto it to read the ring's size." },
      { q: "How do I measure a ring on a ring stick?", a: "Slide the ring onto the stick without forcing it until it stops, keep it level, and read the size mark at the ring's position." },
      { q: "Can a ring stick measure a finger?", a: "No. A ring stick measures rings. To measure a finger, use a ring sizer." },
      { q: "Where can I buy a Rudra ring stick?", a: "Single pieces are available on our Amazon store. For wholesale or export orders, contact Vishwa Engineering." },
    ],
  },
  {
    slug: "diamond-tweezer",
    name: "Rudra Diamond Tweezer",
    shortName: "Diamond Tweezer",
    category: "Stone Handling",
    metaTitle: "Precision Diamond Tweezers for Gem Handling | Rudra",
    metaDescription:
      "Stainless steel diamond tweezers by Rudra for a precise grip during grading, sorting and jewellery setting. Designed for gemologists and jewellers.",
    keywords: ["diamond tweezers", "gemstone tweezers", "stainless steel tweezers", "jewellery tweezers"],
    summary: "Stainless steel tweezers with fine tips for a precise, controlled grip on small stones.",
    intro:
      "Rudra diamond tweezers help jewellers grip and position small stones during inspection and setting. Made from stainless steel, their narrow tips let you handle a stone with care while keeping fingers clear of the work area.",
    features: [
      "Stainless steel construction for workshop use",
      "Narrow tips support careful handling of small stones",
      "Useful for sorting, inspection and jewellery setting",
    ],
    sections: [
      {
        heading: "Careful stone handling",
        paragraphs: [
          "Check that the tips meet evenly before picking up a stone and hold the tool with a light grip over a clear surface or tray. Gentle, steady pressure gives control without squeezing too hard.",
          "Store the tweezers safely after use to protect the tips. A clean, straight tip grips more evenly — inspect the tips from time to time.",
        ],
      },
      {
        heading: "Choosing diamond tweezers",
        paragraphs: [
          "Good diamond tweezers have tips that meet evenly along their length and a spring that feels light in the hand. An even tip grips a stone securely without the need to squeeze, which reduces the chance of a stone slipping away.",
          "Keep separate tweezers for different tasks if you can, such as sorting and setting, and protect the tips when the tool is not in use. Damaged tips are the most common reason stones slip.",
        ],
      },
    ],
    audience: ["Jewellery setters", "Gem labs", "Diamond sorters"],
    images: [
      img("rudra-diamond-tweezers-2-r.webp", "Rudra stainless steel diamond tweezers"),
      img("rudra-diamond-tweezers-4-r.webp", "Fine tip diamond tweezers"),
      img("rudra-diamond-tweezers-3-r.webp", "Rudra diamond tweezers – detail view"),
      img("rudra-diamond-tweezers-1-r.webp", "Rudra tweezers product photo"),
    ],
    amazon: "https://amzn.to/49Ikch9",
    faqs: [
      { q: "What are diamond tweezers used for?", a: "They are used to pick up, hold and turn diamonds and small gemstones during sorting, inspection and jewellery setting, without touching the stone with your fingers." },
      { q: "What are Rudra diamond tweezers made of?", a: "They are made from stainless steel, with narrow tips for careful handling of small stones." },
      { q: "How do I stop stones slipping from tweezers?", a: "Use a light, steady grip, work over a tray, and check that the tips meet evenly. Squeezing too hard is a common cause of stones springing away." },
      { q: "Do you make tweezers with a custom logo?", a: "Yes. Our in-house laser marking can engrave your logo or brand name for private-label orders." },
    ],
  },
  {
    slug: "diamond-holder",
    name: "Rudra Diamond Holder",
    shortName: "Diamond Holder",
    category: "Stone Handling",
    metaTitle: "Diamond Holder for Secure Gem Handling | Rudra",
    metaDescription:
      "Rudra diamond holder for precise, secure handling of gemstones during grading, sorting and setting. Durable stainless steel design for jewellers and gemologists.",
    keywords: ["diamond holder", "stone holder", "gem holder tool", "diamond holding tool"],
    summary: "A stainless steel holder with a firm grip for secure, hands-free stone review.",
    intro:
      "The Rudra diamond holder helps jewellers handle small gemstones with care during inspection and jewellery work. Its firm stainless steel grip gives better control while you sort, review or position a stone.",
    features: [
      "Stainless steel construction for professional use",
      "Firm hold supports careful handling of small stones",
      "Useful for inspection, sorting and setting tasks",
    ],
    sections: [
      {
        heading: "Handle stones with care",
        paragraphs: [
          "Check that the stone sits securely before moving the holder, then position it under good light and inspect from the angle you need. Clear handling lets you review a stone without covering it with your fingers.",
        ],
      },
      {
        heading: "When to use a diamond holder",
        paragraphs: [
          "A holder keeps a stone fixed while you look at it, which is useful when you need to examine the same stone for longer or show it to a customer. Your fingers stay clear of the stone, so nothing blocks the view.",
          "For quick picking and sorting, tweezers are usually faster. Many jewellers use both: tweezers to move stones and a holder to keep one steady for a closer look.",
        ],
      },
    ],
    audience: ["Jewellers", "Gemologists", "Retail stores"],
    images: [
      img("rudra-diamond-holder-3-r.webp", "Rudra stainless steel diamond holder"),
      img("rudra-diamond-holder-2-r.webp", "Rudra diamond holder – detail view"),
      img("rudra-diamond-holder-1-r.webp", "Rudra diamond holder tool"),
      img("rudra-diamond-holder-4-r.webp", "Diamond holder product photo"),
    ],
    faqs: [
      { q: "What is a diamond holder used for?", a: "It grips a diamond or gemstone securely so you can inspect it, show it or position it without touching the stone." },
      { q: "What is the Rudra diamond holder made of?", a: "It is made from stainless steel for professional, everyday use." },
      { q: "Should I use a holder or tweezers?", a: "Tweezers are best for picking up and moving stones quickly. A holder is better for keeping one stone steady while you examine or display it." },
      { q: "Can I order diamond holders in bulk?", a: "Yes. Contact Vishwa Engineering for wholesale, export or private-label orders." },
    ],
  },
  {
    slug: "mobile-stand",
    name: "Rudra Mobile Stand",
    shortName: "Mobile Stand",
    category: "Accessories",
    metaTitle: "Metal Mobile Phone Stand | Rudra Tools",
    metaDescription:
      "Compact metal mobile phone stand by Rudra with a stable viewing angle, port access and support for phones and tablets. Ideal for home, office or travel.",
    keywords: ["metal mobile stand", "phone stand", "tablet stand", "desk mobile holder"],
    summary: "A compact metal stand for hands-free phone or tablet viewing, with open port access.",
    intro:
      "The Rudra mobile phone stand keeps a phone or tablet steady for hands-free viewing. Its metal build suits home, office and travel, and the open design leaves the charging port accessible.",
    features: [
      "Metal construction for daily use",
      "Steady base supports hands-free viewing",
      "Open design gives access to the device port",
      "Works with phones and tablets that fit the stand",
    ],
    sections: [
      {
        heading: "For home, office and travel",
        paragraphs: [
          "Use it for video calls, online meetings, recipes, lessons or reference documents. Place the stand on a level surface, rest the device and adjust until the screen is comfortable to view.",
        ],
      },
      {
        heading: "Why a metal phone stand",
        paragraphs: [
          "A metal stand is heavier than most plastic stands, so it stays put when you tap the screen. That makes it practical on a desk, a shop counter or a kitchen worktop.",
          "Because the port stays open, you can keep the device charging while it stands, which is handy for long video calls or when you follow a recipe or lesson.",
        ],
      },
    ],
    audience: ["Offices", "Homes", "Retail counters", "Travellers"],
    images: [
      img("rudra-mobile-stand-2.webp", "Rudra metal mobile phone stand"),
      img("rudra-mobile-stand-1.png", "Rudra metal phone stand – alternate view"),
      img("rudra-mobile-stand-4.webp", "Rudra mobile stand – side view"),
      img("rudra-mobile-stand-3.png", "Rudra mobile stand – detail view"),
    ],
    amazon: "https://amzn.to/3SPJN0W",
    faqs: [
      { q: "Does the Rudra mobile stand work with tablets?", a: "Yes, it supports phones and tablets that fit the stand." },
      { q: "Can I charge my phone while it is on the stand?", a: "Yes. The open design leaves the charging port accessible." },
      { q: "What is the mobile stand made of?", a: "It is made of metal for a steady base and daily use." },
      { q: "Where can I buy the mobile stand?", a: "It is available on our Amazon store. For bulk or corporate orders, contact Vishwa Engineering." },
    ],
  },
  {
    slug: "diamond-flat-sieves",
    name: "Rudra Diamond Flat Sieves",
    shortName: "Diamond Flat Sieves",
    category: "Sorting & Grading",
    metaTitle: "Diamond Flat Sieves – 0.30 to 2.50 mm Plates | Rudra",
    metaDescription:
      "Rudra stainless steel flat diamond sieves in 45 plate sizes from 0.30 to 2.50 mm, in plate sets K, L and M, for sorting flat diamonds. Made in Navsari, India.",
    keywords: ["diamond flat sieves", "flat sieve plates", "diamond sorting plates", "diamond grading sieves", "flat diamond sieve sizes", "flat diamond sieve plates", "sieve for flat diamonds"],
    summary: "Flat stainless steel sieve plates with uniform perforations for consistent size sorting.",
    intro:
      "Rudra diamond flat sieves help jewellers and gem professionals sort and grade diamonds by size. Made from stainless steel, their flat design sits steadily on the work surface and uniform perforations help users compare stones consistently.",
    features: [
      "Stainless steel construction for professional use",
      "Uniform perforations for consistent size sorting",
      "Flat shape sits steadily on a work surface",
      "Suited to grading, sorting and laboratory work",
    ],
    sections: [
      {
        heading: "How to use the sieves",
        paragraphs: [
          "Choose the sieve that matches your sorting step, place it on a clean, stable surface and add the stones carefully. Review results under suitable lighting and keep size groups organised.",
          "Clean the sieves after use and check the perforations before a new task. If you need a particular size or configuration, confirm availability before ordering.",
        ],
      },
      {
        heading: "Flat diamond sieve plate sizes",
        paragraphs: [
          "Flat diamonds need their own plates, because a thin stone passes a round hole differently from a full-depth one. Rudra flat sieve plates come in 45 sizes from 0.30 mm to 2.50 mm, in steps of 0.05 mm.",
          "The plates are grouped into three standard sets: Set K (21 plates, Eco), Set L (23 plates, Prim) and Set M (45 plates, Prim). Pick the set that covers the sizes you sort most often, or ask us for a custom selection.",
        ],
      },
    ],
    audience: ["Diamond manufacturing units", "Gem labs", "Diamond traders"],
    images: [
      img("rudra-diamond-flat-sieves-1-r.jpg", "Rudra diamond flat sieve plates"),
      img("rudra-diamond-flat-sieves-3-r.jpg", "Flat sieves with uniform perforations"),
      img("rudra-diamond-flat-sieves-2-r.jpg", "Rudra flat sieve close-up"),
    ],
    charts: "flat-sieve",
    faqs: [
      { q: "What sizes are Rudra flat diamond sieve plates?", a: "There are 45 plate sizes from 0.30 mm to 2.50 mm, in 0.05 mm steps. The full list is on this page." },
      { q: "What is the difference between sets K, L and M?", a: "Set K is the Eco set with 21 plates. Sets L and M are Prim sets with 23 and 45 plates. Set M covers every flat plate size." },
      { q: "Why use flat sieves instead of round diamond sieves?", a: "Flat and thin stones pass through round-hole plates differently from full-depth stones. Dedicated flat sieve plates give a more consistent size separation for flat diamonds." },
      { q: "Can I order single flat sieve plates?", a: "Yes. Contact Vishwa Engineering with the plate sizes you need and we will confirm availability and send a quotation." },
    ],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const productCategories = Array.from(new Set(products.map((p) => p.category)));

export const relatedProducts = (p: Product, n = 4) =>
  [
    ...products.filter((x) => x.slug !== p.slug && x.category === p.category),
    ...products.filter((x) => x.slug !== p.slug && x.category !== p.category),
  ].slice(0, n);
