import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { legalDocs } from "@/data/legal";
import { products } from "@/data/products";
import { services } from "@/data/services";
import { buildMetadata } from "@/lib/seo";
import { nav } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Site Map | Rudra Diamond Tools",
  description: "All pages on the Rudra Diamond Tools website: company information, diamond tool products and laser marking services.",
  path: "/site-map/",
});

/** HTML sitemap — helps users and crawlers reach every page within two clicks. */
export default function SiteMapPage() {
  return (
    <>
      <PageHero title="Site Map" crumbs={[{ name: "Site Map", path: "/site-map/" }]} />
      <section className="section">
        <div className="container grid grid--3">
          <div>
            <h2 style={{ fontSize: "1.4rem" }}>Pages</h2>
            <ul>
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
              {legalDocs.map((d) => (
                <li key={d.path}>
                  <Link href={d.path}>{d.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 style={{ fontSize: "1.4rem" }}>Products</h2>
            <ul>
              {products.map((p) => (
                <li key={p.slug}>
                  <Link href={`/product/${p.slug}/`}>{p.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 style={{ fontSize: "1.4rem" }}>Services</h2>
            <ul>
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/service/${s.slug}/`}>{s.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
