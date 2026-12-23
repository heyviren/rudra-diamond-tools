import type { MetadataRoute } from "next";
import { legalDocs } from "@/data/legal";
import { products } from "@/data/products";
import { services } from "@/data/services";
import { absoluteUrl } from "@/lib/site";

/** /sitemap.xml — includes image entries so product photos get indexed in Google Images. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly", images?: string[]) => ({
    url: absoluteUrl(path),
    lastModified,
    changeFrequency,
    priority,
    ...(images && { images: images.map((i) => absoluteUrl(i)) }),
  });

  return [
    page("/", 1, "weekly", ["/images/hero-diamond-tools.webp"]),
    page("/products/", 0.9, "weekly"),
    ...products.map((p) => page(`/product/${p.slug}/`, 0.8, "monthly", p.images.map((i) => i.src))),
    page("/services/", 0.8),
    ...services.map((s) => page(`/service/${s.slug}/`, 0.7, "monthly", [s.image.src])),
    page("/export/", 0.9, "monthly", ["/images/hero-diamond-tools.webp"]),
    page("/about-us/", 0.6),
    page("/contact-us/", 0.6),
    page("/site-map/", 0.3, "yearly"),
    ...legalDocs.map((d) => page(d.path, 0.3, "yearly")),
  ];
}
