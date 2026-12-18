import type { Metadata } from "next";
import { pageMetadata } from "@/app/seo";
import LegalDocument from "@/app/components/LegalDocument";
import { LEGAL, LEGAL_EFFECTIVE, LEGAL_PREVIOUS } from "@/app/legal/documents";

export const metadata: Metadata = pageMetadata({
  path: "/privacy",
  title: "Privacy Policy | Directive",
  description: "What information the Directive app and website handle, and what happens to it.",
});

export default function PrivacyPage() {
  // Shows the version in force and links to the one it replaced.
  const notice = LEGAL_PREVIOUS.privacy
    ? { text: `In effect since ${LEGAL_EFFECTIVE}.`, linkText: "Read the previous version", href: "/privacy/previous" }
    : undefined;
  return <LegalDocument doc={LEGAL.privacy} notice={notice} />;
}
