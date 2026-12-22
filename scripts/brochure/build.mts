/**
 * Builds the printable company brochure / product catalogue (A4 PDF)
 * from the same data the website uses, so the two never drift apart.
 *
 *   npm run build          # once, so the self-hosted fonts exist in .next/
 *   npm run brochure       # writes public/docs/vishwa-engineering-brochure.pdf
 *
 * Rendering is done by headless Google Chrome (print-to-PDF).
 */
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { exportMarkets, exportSteps, globalReasons } from "../../src/data/company.ts";
import { products } from "../../src/data/products.ts";
import { services } from "../../src/data/services.ts";
import { assortingSets, flatSieveSizes, largeSieveSizes, plateSets, setsBySieveSize, sieveSizes, stonesPerCarat } from "../../src/data/sieveCharts.ts";
import { formatAddress, site } from "../../src/lib/site.ts";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../..");
/**
 * Images are downscaled to print size (≈300 dpi at their largest use) and
 * re-encoded as JPEG with macOS `sips`, keeping the PDF small enough to email.
 */
const cacheDir = join(here, ".cache");
mkdirSync(cacheDir, { recursive: true });
const pub = (p: string) => {
  const src = join(root, "public", p);
  if (p.endsWith(".pdf") || p.includes("rudra-logo")) return pathToFileURL(src).href;
  const out = join(cacheDir, p.replace(/^\//, "").replace(/[\/]/g, "_").replace(/\.\w+$/, ".jpg"));
  if (!existsSync(out)) {
    try {
      execFileSync("sips", ["-Z", "900", "-s", "format", "jpeg", "-s", "formatOptions", "65", src, "--out", out], { stdio: "ignore" });
    } catch {
      return pathToFileURL(src).href;
    }
  }
  return pathToFileURL(out).href;
};
const web = site.url.replace(/^https?:\/\//, "");
const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* ---------- fonts: reuse the self-hosted Montserrat + Nunito from the Next build ---------- */
function fontFaces(): string {
  const dir = join(root, ".next/static/chunks");
  if (!existsSync(dir)) return "";
  for (const f of readdirSync(dir).filter((f) => f.endsWith(".css"))) {
    const css = readFileSync(join(dir, f), "utf8");
    if (!css.includes("font-family:Montserrat")) continue;
    const media = pathToFileURL(join(root, ".next/static/media")).href;
    return (css.match(/@font-face\{[^}]*\}/g) ?? [])
      .filter((r) => !r.includes("Fallback"))
      .map((r) => r.replace(/url\(\.\.\/media\//g, `url(${media}/`))
      .join("\n");
  }
  return "";
}

const icon: Record<string, string> = {
  factory: '<path d="M3 21V10l6 3V10l6 3V6l6 3v12z"/><path d="M7 17h2M12 17h2M17 17h2"/>',
  file: '<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 13h6M9 17h6"/>',
  laser: '<path d="M12 2v6M12 16v6M2 12h6M16 12h6"/><circle cx="12" cy="12" r="3"/>',
  quality: '<circle cx="12" cy="9" r="6"/><path d="m9 14-2 7 5-3 5 3-2-7"/>',
  package: '<path d="m3 7 9-4 9 4v10l-9 4-9-4z"/><path d="m3 7 9 4 9-4M12 11v10"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  phone: '<path d="M5 3h4l2 5-3 2a11 11 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  web: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  pin: '<path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  wa: '<path d="M4 20l1.3-4A8 8 0 1 1 8 19z"/><path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2z"/>',
};
const svg = (name: string, cls = "ic") =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icon[name] ?? icon.quality}</svg>`;

const years = new Date().getFullYear() - site.foundingYear;
const edition = `${new Date().getFullYear()}–${String(new Date().getFullYear() + 1).slice(2)}`;

const registrations = [
  ["MSME", "Udyam registered", site.udyam],
  ["EEPC", "India member", "Engineering Export Promotion Council"],
  ["IEC", "Licensed exporter", site.iec],
  ["GST", "Registered", site.gstin],
];

/* ---------- page helpers ---------- */
/** Diagonal repeated watermark, drawn above everything (photos included). */
const watermark = `<div class="wm" aria-hidden="true">${Array.from(
  { length: 13 },
  (_, r) => `<p style="margin-left:${r % 2 ? -48 : 0}mm">${`<b>RUDRA DIAMOND TOOLS</b><span>${web}</span>`.repeat(4)}</p>`,
).join("")}</div>`;
let pageNo = 0;
const page = (cls: string, body: string, footer = true) => {
  pageNo++;
  return `<section class="page ${cls}">${body}${
    footer
      ? `<footer class="pfoot"><span>${esc(site.name)} · ${esc(site.legalName)}</span><span>${web}</span><span>${String(pageNo).padStart(2, "0")}</span></footer>`
      : ""
  }${watermark}</section>`;
};

const productBlock = (p: (typeof products)[number], i: number) => {
  const [main, ...rest] = p.images;
  const thumbs = rest.slice(0, 3);
  return `<article class="prod">
    <div class="prod__media">
      <div class="prod__main"><img src="${pub(main.src)}" alt=""></div>
      <div class="prod__thumbs">${thumbs.map((t) => `<div><img src="${pub(t.src)}" alt=""></div>`).join("")}</div>
    </div>
    <div class="prod__info">
      <div class="prod__top"><span class="prod__num">${String(i + 1).padStart(2, "0")}</span><span class="prod__cat">${esc(p.category)}</span></div>
      <h2>${esc(p.name)}</h2>
      <p class="prod__intro">${esc(p.intro)}</p>
      <h3>Key features</h3>
      <ul class="ticks">${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
      <h3>Ideal for</h3>
      <ul class="tags">${p.audience.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>
      <div class="prod__foot">
        <span>OEM logo marking · Bulk &amp; export supply</span>
        <a href="${site.url}/product/${p.slug}/">${web}/product/${p.slug}/</a>
      </div>
    </div>
  </article>`;
};

/* ---------- pages ---------- */
const pages: string[] = [];

// 1. Cover
pages.push(
  page(
    "dark cover",
    `<div class="glow g1"></div><div class="glow g2"></div><div class="gridbg"></div>
    <div class="cover__top">
      <div class="logo-pill"><img src="${pub(site.logo)}" alt="Rudra logo"></div>
      <div class="cover__edition">Product Catalogue<br><strong>Edition ${edition}</strong></div>
    </div>
    <div class="cover__body">
      <div class="badge-line"><span class="dot"></span>Manufacturer &amp; Exporter · India · Since ${site.foundingYear}</div>
      <h1>Precision <span class="grad">diamond tools</span>,<br>made in India for the<br>world&rsquo;s diamond trade</h1>
      <p class="cover__lead">Diamond sieves, loupes, tweezers, ring sizers and grading tools by <strong>${esc(site.legalName)}</strong> — supplied factory-direct to jewellers, gem laboratories, importers and brands worldwide.</p>
    </div>
    <div class="cover__img"><img src="${pub("/images/hero-diamond-tools.webp")}" alt=""></div>
    <div class="cover__regs">${registrations.map(([a, b]) => `<div><strong>${a}</strong><span>${b}</span></div>`).join("")}</div>
    <div class="cover__web">${svg("web")} ${web} &nbsp;·&nbsp; ${svg("mail")} ${site.email} &nbsp;·&nbsp; ${svg("phone")} ${site.phones[0].display}</div>`,
    false,
  ),
);

// 2. Company profile
pages.push(
  page(
    "light",
    `<div class="eyebrow">About us</div>
    <h1 class="ptitle">${years}+ years of precision, from the heart of the diamond industry</h1>
    <div class="cols2">
      <div>
        <p class="lead">Founded in ${site.foundingYear} in Navsari, Gujarat — next to Surat, where most of the world&rsquo;s diamonds are cut and polished — <strong>${esc(site.legalName)}</strong> manufactures the everyday tools diamond professionals depend on.</p>
        <p>Under our registered <strong>Rudra</strong> brand we make diamond sieves, sieve stands, washing jars, loupes, eye glasses, tripods, tweezers, holders, ring sizers, ring sticks and accessories. Every piece is checked before dispatch, and our in-house laser marking lets us engrave your logo for private-label supply.</p>
        <div class="vm">
          <div><h3>Our vision</h3><p>To lead the diamond tools industry through innovation and excellence, setting global benchmarks in quality and sustainability.</p></div>
          <div><h3>Our mission</h3><p>To craft superior diamond tools and exceed customer expectations with unmatched quality, innovation and service.</p></div>
        </div>
      </div>
      <div class="cred">
        <div class="cred__head">Company profile</div>
        <dl>
          <div><dt>Legal entity</dt><dd>${esc(site.legalName)}</dd></div>
          <div><dt>Brand</dt><dd>Rudra&reg; Diamond Tools</dd></div>
          <div><dt>Established</dt><dd>${site.foundingYear}, Navsari, Gujarat, India</dd></div>
          <div><dt>Business type</dt><dd>Manufacturer, exporter &amp; supplier</dd></div>
          <div><dt>GSTIN</dt><dd><code>${site.gstin}</code></dd></div>
          <div><dt>Import Export Code</dt><dd><code>${site.iec}</code></dd></div>
          <div><dt>MSME Udyam No.</dt><dd><code>${site.udyam}</code></dd></div>
          <div><dt>Export council</dt><dd>Member, EEPC India</dd></div>
          <div><dt>Exporting to</dt><dd>${exportMarkets.filter((m) => "current" in m && m.current).map((m) => m.name).join(", ")} &amp; more</dd></div>
        </dl>
      </div>
    </div>
    <div class="eyebrow" style="margin-top:9mm">Why buyers choose Rudra</div>
    <div class="reasons">${globalReasons
      .map((r) => `<div class="reason">${svg(r.icon, "ic ic--box")}<div><h3>${esc(r.title)}</h3><p>${esc(r.text)}</p></div></div>`)
      .join("")}</div>`,
  ),
);

// 3. Range overview
pages.push(
  page(
    "light",
    `<div class="eyebrow">Product range</div>
    <h1 class="ptitle">${products.length} essential tools for every diamond bench</h1>
    <p class="lead narrow">Sorting, inspection, handling and sizing tools — order across the full range in a single shipment.</p>
    <div class="overview">${products
      .map(
        (p, i) => `<div class="ov"><div class="ov__img"><img src="${pub(p.images[0].src)}" alt=""></div>
        <div class="ov__txt"><span>${String(i + 1).padStart(2, "0")} · ${esc(p.category)}</span><strong>${esc(p.shortName)}</strong></div></div>`,
      )
      .join("")}</div>`,
  ),
);

// 4+. Products, two per page
for (let i = 0; i < products.length; i += 2) {
  pages.push(page("light prodpage", products.slice(i, i + 2).map((p, j) => productBlock(p, i + j)).join('<div class="sep"></div>')));
}

/* ---------- Diamond sieve reference charts ---------- */
const chartHead = (eyebrow: string, title: string, intro = "") =>
  `<div class="eyebrow">${eyebrow}</div><h1 class="ptitle chart-title">${title}</h1>${intro ? `<p class="chart-intro">${intro}</p>` : ""}`;

// 1. Sieve size chart: set key, 143 plates in four columns, then larger plates
{
  const quarter = Math.ceil(sieveSizes.length / 4);
  const cols = [0, 1, 2, 3].map((k) => sieveSizes.slice(k * quarter, (k + 1) * quarter));
  const dot = (n: number) => `<i class="sd sd${n}">${n}</i>`;
  pages.push(
    page(
      "light chartpage sizepage",
      `${chartHead("Reference chart", "Diamond Sieves Size Chart", "The coloured number beside each plate shows the smallest set that includes it. Every larger set includes it too.")}
      <div class="setkey">${assortingSets
        .map(
          (s) => `<div class="sk sk${s.set}"><span>Set ${s.set}</span><strong>${s.plates}<small>plates</small></strong><div>${assortingSets
            .filter((x) => x.set <= s.set)
            .map((x) => dot(x.set))
            .join("")}</div></div>`,
        )
        .join("")}</div>
      <div class="quad">${cols
        .map(
          (c, k) => `<table class="ct sz"><thead><tr><th>No.</th><th>Plate</th><th>mm</th><th>Set</th></tr></thead><tbody>${c
            .map((r, i) => `<tr><td>${k * quarter + i + 1}</td><td>${esc(r.plate)}</td><td>${esc(r.mm)}</td><td>${dot(r.set)}</td></tr>`)
            .join("")}</tbody></table>`,
        )
        .join("")}</div>
      <h2 class="ch big-h">Larger plates <span>plate number / size in mm</span></h2>
      <div class="biggrid">${largeSieveSizes.map((r) => `<span><b>${esc(r.plate)}</b>${esc(r.mm)}</span>`).join("")}</div>`,
    ),
  );
}

// 2. Stones per carat + flat diamond sizes + sets available per sieve size
pages.push(
  page(
    "light chartpage",
    `${chartHead("Reference chart", "Stones per Carat &amp; Flat Diamond Sieves")}
    <div class="duo">
      <div>
        <h2 class="ch">Approximate stones per carat</h2>
        <table class="ct ct--dense"><thead><tr><th>Plate No.</th><th>Stones / carat</th><th>Points</th></tr></thead><tbody>${stonesPerCarat
          .map((r) => `<tr><td>${esc(r.plate)}</td><td>${esc(r.perCarat)} ct</td><td>${r.points ? `${esc(r.points)} pts` : "–"}</td></tr>`)
          .join("")}</tbody></table>
      </div>
      <div>
        <h2 class="ch">Sieve plates for sorting flat diamonds</h2>
        <div class="flatgrid">${flatSieveSizes.map((f) => `<span>${esc(f)} mm</span>`).join("")}</div>
        <h2 class="ch" style="margin-top:6mm">Sets available by sieve size</h2>
        <table class="ct ct--sets"><thead><tr><th>Sieve size</th><th>Plate sets</th></tr></thead><tbody>${setsBySieveSize
          .map(
            (r) => `<tr><td>${esc(r.size)}</td><td>${r.sets
              .map((c) => {
                const set = plateSets.find((x) => x.code === c);
                return `<span class="setchip"><b>${c}</b>${set ? set.plates.length : ""}</span>`;
              })
              .join("")}</td></tr>`,
          )
          .join("")}</tbody></table>
        <p class="chart-note">Chip shows set letter and number of plates. Big 6&Prime; and 8&Prime; sieves are available in all size chart numbers.</p>
      </div>
    </div>`,
  ),
);

// 3+. Plate sets A–M, grouped so each page is full but never overflows
{
  const groups = [["A", "B", "C", "D", "E"], ["F", "G", "H", "K"], ["I", "J", "L", "M"]];
  for (const g of groups) {
    pages.push(
      page(
        "light chartpage",
        `${chartHead("Reference chart", "Diamond Sieves Set of Plate Numbers")}
        ${g
          .map((code) => {
            const set = plateSets.find((x) => x.code === code)!;
            const perRow = set.plates.length === 21 || set.plates.length === 23 || set.plates.length === 45 ? 12 : 10;
            return `<section class="pset"><div class="pset__bar"><span class="pset__code">${set.code}</span>${esc(set.title)}</div>
            <div class="pset__grid" style="grid-template-columns:repeat(${perRow},1fr)">${set.plates.map((n) => `<span>${esc(n)}</span>`).join("")}</div></section>`;
          })
          .join("")}`,
      ),
    );
  }
}

// Services + process
pages.push(
  page(
    "light",
    `<div class="eyebrow">Laser marking · OEM branding</div>
    <h1 class="ptitle">Your logo on our tools — and laser services for your parts</h1>
    <div class="svc">${services
      .map(
        (s) => `<div class="svc__card"><div class="svc__img"><img src="${pub(s.image.src)}" alt=""></div><h3>${esc(s.name)}</h3><p>${esc(s.summary)}</p></div>`,
      )
      .join("")}</div>
    <div class="eyebrow" style="margin-top:9mm">How ordering works</div>
    <h2 class="ptitle sm">From enquiry to your door in six clear steps</h2>
    <ol class="steps">${exportSteps
      .map((s, i) => `<li><span>${String(i + 1).padStart(2, "0")}</span><div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div></li>`)
      .join("")}</ol>
    <div class="markets"><strong>${svg("globe")} We ship worldwide, including:</strong> ${exportMarkets.map((m) => esc(m.name)).join(" · ")}</div>`,
  ),
);

// Back cover / contact
pages.push(
  page(
    "dark back",
    `<div class="glow g1"></div><div class="glow g2"></div><div class="gridbg"></div>
    <div class="back__inner">
      <div class="logo-pill"><img src="${pub(site.logo)}" alt="Rudra logo"></div>
      <div class="eyebrow light">Request a quotation</div>
      <h1>Tell us what you need.<br><span class="grad">We&rsquo;ll quote fast.</span></h1>
      <p class="cover__lead">Share the products, quantities and destination country. You&rsquo;ll get factory-direct pricing, packing details and lead time — from the manufacturer, not a middleman.</p>
      <div class="contacts">
        <div>${svg("web")}<span><small>Website</small>${web}</span></div>
        <div>${svg("mail")}<span><small>Email</small>${site.email}</span></div>
        <div>${svg("wa")}<span><small>WhatsApp / Phone</small>${site.phones[0].display}</span></div>
        <div>${svg("phone")}<span><small>Phone</small>${site.phones[1].display}</span></div>
      </div>
      <div class="addr">
        <div>${svg("factory")}<span><small>Workshop</small>${esc(formatAddress(site.workshop))}</span></div>
        <div>${svg("pin")}<span><small>Office</small>${esc(formatAddress(site.office))}</span></div>
      </div>
      <div class="cover__regs">${registrations.map(([a, b, c]) => `<div><strong>${a}</strong><span>${b}</span><em>${c}</em></div>`).join("")}</div>
      <p class="fine">Also available to retail buyers on our Amazon store. Rudra&reg; is a brand of ${esc(site.legalName)}. Product images are representative; specifications may vary by size and batch.</p>
    </div>`,
    false,
  ),
);

const css = readFileSync(join(here, "brochure.css"), "utf8");
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<title>Rudra Diamond Tools – Product Catalogue ${edition} | ${esc(site.legalName)}</title>
<meta name="author" content="${esc(site.legalName)}">
<meta name="description" content="Rudra diamond tools product catalogue and company profile – ${esc(site.legalName)}, India.">
<style>${fontFaces()}\n${css}</style></head><body>${pages.join("\n")}</body></html>`;

const outDir = join(root, "public/docs");
mkdirSync(outDir, { recursive: true });
const htmlPath = join(here, "brochure.html");
writeFileSync(htmlPath, html);

const chrome = process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const pdfPath = join(outDir, "vishwa-engineering-brochure.pdf");
execFileSync(chrome, [
  "--headless=new",
  ...(process.getuid?.() === 0 ? ["--no-sandbox"] : []),
  "--disable-gpu",
  "--no-pdf-header-footer",
  "--allow-file-access-from-files",
  "--virtual-time-budget=10000",
  `--print-to-pdf=${pdfPath}`,
  pathToFileURL(htmlPath).href,
], { stdio: "inherit" });
console.log(`Brochure: ${pdfPath} (${pages.length} pages)`);
