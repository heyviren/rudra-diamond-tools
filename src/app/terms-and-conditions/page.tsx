import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { terms } from "@/data/legal";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `${terms.title} | Rudra Diamond Tools`,
  description: "Terms for using the Rudra Diamond Tools website and buying from Vishwa Engineering: quotations, payment, delivery, cancellation, returns and refunds.",
  path: terms.path,
});

export default function TermsPage() {
  return <LegalPage doc={terms} />;
}
