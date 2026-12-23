import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { privacy } from "@/data/legal";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `${privacy.title} | Rudra Diamond Tools`,
  description: "How Vishwa Engineering (Rudra Diamond Tools) collects, uses, shares and protects personal information, and the choices you have.",
  path: privacy.path,
});

export default function PrivacyPage() {
  return <LegalPage doc={privacy} />;
}
