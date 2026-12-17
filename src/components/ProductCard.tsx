import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";
import { Icon } from "./Icon";

export function ProductCard({ product, headingLevel = 3 }: { product: Product; headingLevel?: 2 | 3 }) {
  const H = `h${headingLevel}` as "h2" | "h3";
  const cover = product.images[0];
  return (
    <article className="pcard">
      <div className="pcard__media">
        <Image src={cover.src} alt={cover.alt} fill sizes="(max-width: 540px) 100vw, (max-width: 860px) 50vw, 25vw" />
      </div>
      <div className="pcard__body">
        <span className="pcard__tag">{product.category}</span>
        <H>
          <Link href={`/product/${product.slug}/`}>{product.name}</Link>
        </H>
        <p>{product.summary}</p>
        <span className="pcard__more" aria-hidden="true">
          View details <Icon name="arrow" width={16} height={16} />
        </span>
      </div>
    </article>
  );
}
