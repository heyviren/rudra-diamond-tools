import Link from "next/link";
import { site } from "@/lib/site";
import { Icon, WhatsAppIcon } from "./Icon";

export function CtaBand({
  title = "Let's talk about your requirement",
  text = "Get factory-direct pricing on diamond sieves and grading tools, bulk orders, exports and laser marking work. Our team replies quickly.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="section">
      <div className="container">
        <div className="cta-band">
          <div>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
          <div className="btn-row">
            <Link href="/contact-us/" className="btn btn--light">
              Request a Quote <Icon name="arrow" width={18} height={18} />
            </Link>
            <a
              href={`https://wa.me/${site.whatsapp}`}
              className="btn btn--ghost"
              style={{ borderColor: "#fff", color: "#fff" }}
              target="_blank"
              rel="noopener"
            >
              <WhatsAppIcon width={18} height={18} /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
