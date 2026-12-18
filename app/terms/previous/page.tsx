import type { Metadata } from "next";
import { pageMetadata } from "@/app/seo";
import { notFound } from "next/navigation";
import LegalDocument from "@/app/components/LegalDocument";
import { LEGAL_EFFECTIVE, LEGAL_PREVIOUS } from "@/app/legal/documents";

// The version still in force while a new one is pending. Made from the documents, like the main page.
export const metadata: Metadata = {
  ...pageMetadata({
    path: "/terms/previous",
    title: "Terms of Service (previous version) | Directive",
    description: "The version of this document that applied until the current one took effect.",
  }),
  robots: { index: false },
};

export default function PreviousTermsPage() {
  const doc = LEGAL_PREVIOUS.terms;
  if (!doc) notFound();
  return (
    <LegalDocument
      doc={doc}
      notice={{ text: `This version applied until ${LEGAL_EFFECTIVE}.`, linkText: "Read the current version", href: "/terms" }}
    />
  );
}
