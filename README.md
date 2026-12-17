# Rudra Diamond Tools — website rebuild

Next.js 16 (App Router) + TypeScript rebuild of rudradiamondtools.com for **Vishwa Engineering**.
Brand colours (navy `#2A348D`, magenta `#E9038A`, rose `#CC3366`) and fonts (Montserrat + Nunito) are kept from the original site.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (all pages pre-rendered as static HTML)
npm start
```

## Where to edit content

| What | File |
| --- | --- |
| Company name, phones, email, addresses, GSTIN, social links | `src/lib/site.ts` |
| Products (text, features, images, Amazon links, FAQs, SEO titles) | `src/data/products.ts` |
| Services (laser marking / engraving) | `src/data/services.ts` |
| Testimonials, clients, "why choose us", home FAQs | `src/data/company.ts` |
| Colours, spacing, all styling | `src/app/globals.css` |

Add a product by adding an entry to `products.ts` and its images to `public/images/products/` — the page, sitemap entry, structured data, footer link and related-product links are generated automatically.

## SEO built in

- **Same URLs as the old WordPress site** (`/product/diamond-sieve/`, `/service/…/`, trailing slashes) so existing rankings and backlinks keep working. Old brochure / feed / sitemap URLs are 301-redirected (`next.config.ts`).
- **Static HTML for every page** (SSG) — fast, fully crawlable, great Core Web Vitals.
- **Unique title, meta description, keywords and canonical URL** per page; Open Graph + Twitter cards.
- **Structured data (JSON-LD)**: Organization + LocalBusiness (NAP, GSTIN, map, socials), WebSite, BreadcrumbList on every inner page, Product on product pages, Service on service pages, ItemList on listings, FAQPage where there are FAQs, ContactPage.
- **`/sitemap.xml`** (with image entries for Google Images), **`/robots.txt`**, web manifest, HTML site map at `/site-map/`.
- Generated **1200×630 share image** (`src/app/opengraph-image.tsx`) and square favicon/apple icon.
- One `<h1>` per page, semantic landmarks, descriptive alt text, breadcrumbs, skip link, keyboard focus styles.
- Self-hosted fonts (`next/font`), AVIF/WebP responsive images (`next/image`), lazy-loaded map, the hero animation is a 2 KB SVG that respects reduced-motion.
- Strong internal linking: footer links to every product/service, related products, category anchors.
- `en-IN` language and Gujarat geo meta for local search.

## Before / after launch checklist

1. Deploy (Vercel is easiest: import the repo, no config needed) and point `rudradiamondtools.com` at it.
2. Add Google Search Console + Bing verification codes in `src/app/layout.tsx` (`verification`).
3. Submit `https://rudradiamondtools.com/sitemap.xml` in Search Console and use URL Inspection on the home page.
4. Keep the Google Business Profile name, address and phone **identical** to `src/lib/site.ts`.
5. The contact form opens WhatsApp or the visitor's email app (no server needed). If you want form submissions emailed automatically, add an API route with an email service (e.g. Resend).
6. Optional: add real product sizes/specs per product — more unique detail per page ranks better.
