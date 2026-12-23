import Link from "next/link";
import type { ReactNode } from "react";
import { privacy, type LegalDoc } from "@/data/legal";
import { formatAddress, site } from "@/lib/site";
import { PageHero } from "./PageHero";

/** Renders **bold** and links mentions of the Privacy Policy from the terms page. */
function inline(text: string, doc: LegalDoc): ReactNode[] {
  return text.split(/(\*\*.+?\*\*|Privacy Policy)/).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part === privacy.title && doc !== privacy)
      return (
        <Link key={i} href={privacy.path}>
          {part}
        </Link>
      );
    return part;
  });
}

function Body({ lines, doc }: { lines: string[]; doc: LegalDoc }) {
  const blocks: (string | string[])[] = [];
  for (const line of lines) {
    if (!line.startsWith("- ")) {
      blocks.push(line);
      continue;
    }
    const last = blocks[blocks.length - 1];
    if (Array.isArray(last)) last.push(line.slice(2));
    else blocks.push([line.slice(2)]);
  }
  return blocks.map((b, i) =>
    Array.isArray(b) ? (
      <ul key={i}>
        {b.map((item) => (
          <li key={item}>{inline(item, doc)}</li>
        ))}
      </ul>
    ) : (
      <p key={i}>{inline(b, doc)}</p>
    ),
  );
}

export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <>
      <PageHero title={doc.title} crumbs={[{ name: doc.title, path: doc.path }]} />
      <section className="section">
        <div className="container">
          <div className="prose">
            <p>{doc.intro}</p>
            {doc.sections.map((s, i) => (
              <div key={s.heading}>
                <h2>
                  {i + 1}. {s.heading}
                </h2>
                <Body lines={s.body} doc={doc} />
              </div>
            ))}
            <address style={{ marginTop: "2rem", fontStyle: "normal" }}>
              <strong>
                {site.legalName} ({site.name})
              </strong>
              <br />
              Office: {formatAddress(site.office)}
              <br />
              Workshop: {formatAddress(site.workshop)}
              <br />
              Email: <a href={`mailto:${site.email}`}>{site.email}</a>
              <br />
              Phone:{" "}
              {site.phones.map((p, i) => (
                <span key={p.tel}>
                  {i > 0 && ", "}
                  <a href={`tel:${p.tel}`}>{p.display}</a>
                </span>
              ))}
            </address>
            <p style={{ marginTop: "1.5rem", fontSize: "0.8rem", color: "var(--muted)" }}>Last updated: {doc.updated}</p>
          </div>
        </div>
      </section>
    </>
  );
}
