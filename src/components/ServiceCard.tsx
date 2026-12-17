import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/data/services";
import { Icon } from "./Icon";

export function ServiceCard({ service, headingLevel = 3 }: { service: Service; headingLevel?: 2 | 3 }) {
  const H = `h${headingLevel}` as "h2" | "h3";
  return (
    <article className="scard">
      <div className="scard__media">
        <Image src={service.image.src} alt={service.image.alt} fill sizes="(max-width: 860px) 100vw, 33vw" />
      </div>
      <div className="scard__body">
        <H>
          <Link href={`/service/${service.slug}/`}>{service.name}</Link>
        </H>
        <p>{service.summary}</p>
        <span className="pcard__more" aria-hidden="true">
          Learn more <Icon name="arrow" width={16} height={16} />
        </span>
      </div>
    </article>
  );
}
