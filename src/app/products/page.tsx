import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";
import { productCategories, products } from "@/data/products";
import { buildMetadata, itemListJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Diamond Grading Tools & Sieves | Rudra Diamond Tools",
  description:
    "Browse Rudra diamond grading tools: diamond sieves, flat sieves, loupes, eye glasses, tweezers, holders, ring sizers and more — made by Vishwa Engineering, Gujarat, since 1995.",
  path: "/products/",
  keywords: ["diamond grading tools", "diamond sieves", "diamond loupe", "diamond tweezers", "ring sizer", "jewellery tools India"],
  image: "/images/hero-diamond-tools.webp",
});

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, "-").replace(/(^-|-$)/g, "");

export default function ProductsPage() {
  return (
    <>
      <JsonLd data={itemListJsonLd("Rudra Diamond Tools – Products", products.map((p) => ({ name: p.name, path: `/product/${p.slug}/` })))} />
      <PageHero
        title="Diamond Tools & Grading Equipment"
        intro="Precision-made Rudra tools for sorting, inspecting, handling and sizing diamonds and gemstones — trusted by jewellers, gemologists and traders."
        crumbs={[{ name: "Products", path: "/products/" }]}
      />

      <section className="section">
        <div className="container">
          <nav aria-label="Product categories" style={{ marginBottom: "2.5rem" }}>
            <ul className="pill-list">
              {productCategories.map((c) => (
                <li key={c}>
                  <a href={`#${slugify(c)}`}>{c}</a>
                </li>
              ))}
            </ul>
          </nav>

          {productCategories.map((cat) => (
            <section key={cat} id={slugify(cat)} aria-labelledby={`h-${slugify(cat)}`} style={{ marginBottom: "3.5rem", scrollMarginTop: "100px" }}>
              <h2 id={`h-${slugify(cat)}`} style={{ fontSize: "1.6rem" }}>
                {cat}
              </h2>
              <div className="grid grid--4">
                {products
                  .filter((p) => p.category === cat)
                  .map((p) => (
                    <ProductCard key={p.slug} product={p} />
                  ))}
              </div>
            </section>
          ))}
        </div>
      </section>

      <CtaBand title="Need bulk quantities or a custom size?" text="We supply jewellers, diamond units and traders across India and overseas. Share your requirement for a quick quotation." />
    </>
  );
}
