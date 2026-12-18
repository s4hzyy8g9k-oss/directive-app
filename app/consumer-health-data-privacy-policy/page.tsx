import type { Metadata } from "next";
import { pageMetadata } from "@/app/seo";
import LegalDocument from "@/app/components/LegalDocument";
import { LEGAL, LEGAL_EFFECTIVE, LEGAL_PREVIOUS } from "@/app/legal/documents";

// The page the app's consent screen links to. Its link is always titled exactly
// "Consumer Health Data Privacy Policy" and is always separate from the Privacy Policy link.
export const metadata: Metadata = pageMetadata({
  path: "/consumer-health-data-privacy-policy",
  title: "Consumer Health Data Privacy Policy | Directive",
  description: "The health data Directive collects, why, where it goes, and your rights over it.",
});

export default function ConsumerHealthDataPrivacyPolicyPage() {
  // Shows the version in force and links to the one it replaced.
  const notice = LEGAL_PREVIOUS.health
    ? { text: `In effect since ${LEGAL_EFFECTIVE}.`, linkText: "Read the previous version", href: "/consumer-health-data-privacy-policy/previous" }
    : undefined;
  return <LegalDocument doc={LEGAL.health} notice={notice} />;
}
