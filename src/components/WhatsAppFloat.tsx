import { site } from "@/lib/site";
import { WhatsAppIcon } from "./Icon";

export function WhatsAppFloat() {
  return (
    <a
      className="wa-float"
      href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hello Rudra Diamond Tools, I would like to enquire about your products.")}`}
      target="_blank"
      rel="noopener"
      aria-label="Chat with us on WhatsApp"
    >
      <WhatsAppIcon />
    </a>
  );
}
