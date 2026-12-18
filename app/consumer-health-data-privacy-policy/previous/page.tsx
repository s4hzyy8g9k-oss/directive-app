import type { Metadata } from "next";
import { pageMetadata } from "@/app/seo";
import { notFound } from "next/navigation";
import LegalDocument from "@/app/components/LegalDocument";
import { LEGAL_EFFECTIVE, LEGAL_PREVIOUS } from "@/app/legal/documents";

// The version still in force while a new one is pending. Made from the documents, like the main page.
export const metadata: Metadata = {
  ...pageMetadata({
    path: "/consumer-health-data-privacy-policy/previous",
    title: "Consumer Health Data Privacy Policy (previous version) | Directive",
    description: "The version of this document that applied until the current one took effect.",
  }),
  robots: { index: false },
};

export default function PreviousConsumerHealthDataPrivacyPolicyPage() {
  const doc = LEGAL_PREVIOUS.health;
  if (!doc) notFound();
  return (
    <LegalDocument
      doc={doc}
      notice={{ text: `This version applied until ${LEGAL_EFFECTIVE}.`, linkText: "Read the current version", href: "/consumer-health-data-privacy-policy" }}
    />
  );
}
