import type { Metadata } from "next";
import Link from "next/link";
import StoreButtons from "@/app/components/StoreButtons";

// NFC fuel tag link: directivefitness.com/fuel/nfc?type=...&n=...&kcal=... (Ray's NFC spec, 2026-12-12).
// With Directive installed, iPhone opens the app straight to NFC FUEL (Universal Links, see public/.well-known).
// Otherwise this page explains the tag. Nothing is looked up or stored on the server, and the tag's food is never
// shown here: the query string stays in the visitor's browser.

export const metadata: Metadata = {
  title: "NFC fuel tag | Directive",
  description: "This sticker logs a food in Directive with one tap.",
  robots: { index: false, follow: false },
};

export default function NfcFuelPage() {
  return (
    <main className="relative z-10 mx-auto max-w-3xl px-5 py-16 sm:px-8">
      <Link href="/" className="text-[12px] text-white/40 hover:text-white/70">
        ← Directive
      </Link>
      <h1 className="mt-6 font-display text-[36px] leading-tight text-white sm:text-[40px]">This is a Directive fuel tag.</h1>
      <p className="mt-4 max-w-[56ch] text-[14.5px] leading-relaxed text-white/70">
        Install Directive, then hold the top edge of your phone against the sticker to log it in one tap.
      </p>
      <div className="mt-8">
        <StoreButtons />
      </div>
    </main>
  );
}
