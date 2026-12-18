import type { Metadata } from "next";
import { pageMetadata } from "@/app/seo";
import LegalDocument from "@/app/components/LegalDocument";
import { LEGAL, LEGAL_EFFECTIVE, LEGAL_PREVIOUS } from "@/app/legal/documents";

export const metadata: Metadata = pageMetadata({
  path: "/terms",
  title: "Terms of Service | Directive",
  description: "The Terms of Service for the Directive app and website.",
});

export default function TermsPage() {
  // Shows the version in force and links to the one it replaced.
  const notice = LEGAL_PREVIOUS.terms
    ? { text: `In effect since ${LEGAL_EFFECTIVE}.`, linkText: "Read the previous version", href: "/terms/previous" }
    : undefined;
  return <LegalDocument doc={LEGAL.terms} notice={notice} />;
}
