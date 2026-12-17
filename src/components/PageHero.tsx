import Link from "next/link";
import { breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "./JsonLd";

export interface Crumb {
  name: string;
  path: string;
}

/** Inner-page header with visible breadcrumbs + BreadcrumbList structured data. */
export function PageHero({ title, intro, crumbs }: { title: string; intro?: string; crumbs: Crumb[] }) {
  const all = [{ name: "Home", path: "/" }, ...crumbs];
  return (
    <section className="page-hero">
      <JsonLd data={breadcrumbJsonLd(all)} />
      <div className="container">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <ol>
            {all.map((c, i) => (
              <li key={c.path}>
                {i < all.length - 1 ? <Link href={c.path}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
              </li>
            ))}
          </ol>
        </nav>
        <h1>{title}</h1>
        {intro && <p>{intro}</p>}
      </div>
    </section>
  );
}
