import type { Faq } from "@/data/products";
import { faqJsonLd } from "@/lib/seo";
import { JsonLd } from "./JsonLd";

/** Accessible FAQ accordion (native <details>, zero JS) + FAQPage schema. */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  if (!faqs.length) return null;
  return (
    <div className="faq">
      <JsonLd data={faqJsonLd(faqs)} />
      {faqs.map((f, i) => (
        <details key={f.q} open={i === 0}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
