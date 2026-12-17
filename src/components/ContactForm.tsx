"use client";

import type { FormEvent } from "react";
import { products } from "@/data/products";
import { services } from "@/data/services";
import { site } from "@/lib/site";
import { WhatsAppIcon } from "./Icon";

/**
 * Enquiry form that works on any static host: it composes the enquiry and
 * opens WhatsApp (or the visitor's email app). No backend or third-party
 * form service required. Swap `send` for an API route later if preferred.
 */
export function ContactForm({ defaultInterest = "" }: { defaultInterest?: string }) {

  function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const via = submitter?.value === "email" ? "email" : "whatsapp";
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const body = [
      `Name: ${get("name")}`,
      `Phone: ${get("phone")}`,
      get("email") && `Email: ${get("email")}`,
      get("city") && `City / Country: ${get("city")}`,
      get("interest") && `Interested in: ${get("interest")}`,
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
    <form className="form" onSubmit={send} aria-labelledby="enquiry-title">
      <h2 id="enquiry-title" className="mt-0">
        Send an enquiry
      </h2>
      <p className="muted">Tell us what you need — product, quantity and destination — and we&apos;ll reply with a quotation.</p>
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
          <label htmlFor="cf-city">City / Country</label>
          <input id="cf-city" name="city" autoComplete="address-level2" />
        </div>
      </div>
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
        <label htmlFor="cf-message">Message *</label>
        <textarea id="cf-message" name="message" rows={5} required />
      </div>
      <div className="btn-row">
        <button type="submit" className="btn btn--accent" value="whatsapp">
          <WhatsAppIcon width={18} height={18} /> Send via WhatsApp
        </button>
        <button type="submit" className="btn btn--ghost" value="email">
          Send via Email
        </button>
      </div>
      <p className="form__note">Your details are only used to respond to your enquiry.</p>
    </form>
  );
}
