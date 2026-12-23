"use client";

import type { FormEvent } from "react";
import Link from "next/link";
import { products } from "@/data/products";
import { services } from "@/data/services";
import { site } from "@/lib/site";
import { WhatsAppIcon } from "./Icon";

/**
 * Enquiry form that works on any static host: it composes the enquiry and
 * opens WhatsApp (or the visitor's email app). No backend or third-party
 * form service required. Swap `send` for an API route later if preferred.
 */
const buyerTypes = [
  "Importer / Distributor",
  "Wholesaler / Trader",
  "Jewellery brand (OEM / private label)",
  "Diamond manufacturer",
  "Gem laboratory",
  "Jeweller / Retailer",
  "Other",
];

export function ContactForm({ defaultInterest = "", defaultBuyer = "" }: { defaultInterest?: string; defaultBuyer?: string }) {

  function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const via = submitter?.value === "email" ? "email" : "whatsapp";
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const body = [
      `Name: ${get("name")}`,
      get("company") && `Company: ${get("company")}`,
      get("buyer") && `Business type: ${get("buyer")}`,
      `Phone / WhatsApp: ${get("phone")}`,
      get("email") && `Email: ${get("email")}`,
      get("city") && `Country / City: ${get("city")}`,
      get("interest") && `Interested in: ${get("interest")}`,
      get("qty") && `Approx. quantity: ${get("qty")}`,
      "",
      get("message"),
    ]
      .filter((l): l is string => typeof l === "string")
      .join("\n");

    const url =
      via === "whatsapp"
        ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`New enquiry from website\n\n${body}`)}`
        : `mailto:${site.email}?subject=${encodeURIComponent(`Website enquiry – ${get("interest") || "General"}`)}&body=${encodeURIComponent(body)}`;
    window.open(url, "_blank", "noopener");
  }

  return (
    <form className="form" id="enquiry" onSubmit={send} aria-labelledby="enquiry-title">
      <h2 id="enquiry-title" className="mt-0">
        Request a quotation
      </h2>
      <p className="muted">Tell us the products, quantity and destination country — we&apos;ll reply with pricing, packing and lead time.</p>
      <div className="form__row">
        <div className="field">
          <label htmlFor="cf-name">Full name *</label>
          <input id="cf-name" name="name" required autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="cf-phone">Phone / WhatsApp *</label>
          <input id="cf-phone" name="phone" type="tel" required autoComplete="tel" />
        </div>
      </div>
      <div className="form__row">
        <div className="field">
          <label htmlFor="cf-email">Email</label>
          <input id="cf-email" name="email" type="email" autoComplete="email" />
        </div>
        <div className="field">
          <label htmlFor="cf-city">Country / City *</label>
          <input id="cf-city" name="city" required autoComplete="country-name" placeholder="e.g. Belgium, Antwerp" />
        </div>
      </div>
      <div className="form__row">
        <div className="field">
          <label htmlFor="cf-company">Company</label>
          <input id="cf-company" name="company" autoComplete="organization" />
        </div>
        <div className="field">
          <label htmlFor="cf-buyer">Business type</label>
          <select id="cf-buyer" name="buyer" defaultValue={defaultBuyer}>
            <option value="">Select…</option>
            {buyerTypes.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="form__row">
      <div className="field">
        <label htmlFor="cf-interest">Interested in</label>
        <select id="cf-interest" name="interest" defaultValue={defaultInterest}>
          <option value="">General enquiry</option>
          <optgroup label="Products">
            {products.map((p) => (
              <option key={p.slug}>{p.name}</option>
            ))}
          </optgroup>
          <optgroup label="Services">
            {services.map((s) => (
              <option key={s.slug}>{s.name}</option>
            ))}
          </optgroup>
        </select>
      </div>
      <div className="field">
        <label htmlFor="cf-qty">Approx. quantity</label>
        <input id="cf-qty" name="qty" placeholder="e.g. 200 pcs / 10 sets" />
      </div>
      </div>
      <div className="field">
        <label htmlFor="cf-message">Message *</label>
        <textarea id="cf-message" name="message" rows={4} required placeholder="Sizes, branding / logo needs, delivery timeline…" />
      </div>
      <div className="btn-row">
        <button type="submit" className="btn btn--accent" value="whatsapp">
          <WhatsAppIcon width={18} height={18} /> Send via WhatsApp
        </button>
        <button type="submit" className="btn btn--ghost" value="email">
          Send via Email
        </button>
      </div>
      <p className="form__note">Your details are only used to respond to your enquiry. See our <Link href="/privacy-policy/">Privacy Policy</Link>.</p>
    </form>
  );
}
