import type { Metadata } from "next";
import Link from "next/link";
import { stores } from "@/app/content";
import DownloadContent from "@/app/download/DownloadContent";
import CrewActions from "./CrewActions";

// Flight Crew invite link: directivefitness.com/crew/K7M9P2 (Ray's spec, 2026-12-06).
// With Directive installed, the phone opens the app straight to Join (Universal Links: /crew/* in
// public/.well-known/apple-app-site-association; Android: the app's intent filter plus assetlinks.json).
// Otherwise this page shows the code. COPY CODE & GET DIRECTIVE copies it, then opens /download, which sends
// iPhone to the App Store and Android to Google Play (Ray's choice A). Nothing is looked up on the server.

// Crew codes: exactly 6 characters from 2-9 and A-Z without I, L, O (app rule, confirmed 2026-12-06). The app shows
// them as K9X-42M; links carry the raw form. Accept any case and a hyphen, then copy and link the raw 6 characters.
const CODE_RE = /^[2-9A-HJKMNP-Z]{6}$/;
const raw = (c: string) => decodeURIComponent(c).toUpperCase().replace(/-/g, "");

export async function generateMetadata({ params }: { params: Promise<{ code: string }> }): Promise<Metadata> {
  const code = raw((await params).code);
  return {
    title: "Join my Flight Crew | Directive",
    description: "You're invited to a Flight Crew on Directive.",
    robots: { index: false, follow: false },
    // Apple's Smart App Banner. Needs the numeric App Store id, so it stays off until the listing is public.
    ...(stores.appStoreId ? { itunes: { appId: stores.appStoreId, appArgument: `https://directivefitness.com/crew/${code}` } } : {}),
  };
}

export default async function CrewInvitePage({ params }: { params: Promise<{ code: string }> }) {
  const code = raw((await params).code);
  const valid = CODE_RE.test(code);

  return (
    <main className="relative z-10 mx-auto max-w-3xl px-5 py-16 sm:px-8">
      <Link href="/" className="text-[12px] text-white/40 hover:text-white/70">
        ← Directive
      </Link>
      {valid ? (
        <>
          <p className="mt-6 text-[12px] font-semibold tracking-[0.3em] text-gold">FLIGHT CREW INVITE</p>
          <h1 className="mt-3 font-display text-[36px] leading-tight text-white sm:text-[40px]">Join my Flight Crew on Directive.</h1>
          <p className="mt-4 max-w-[60ch] text-[14.5px] leading-relaxed text-white/70">
            We&apos;ll be accountability partners to help each other stay consistent with our daily nutrition targets. It
            doesn&apos;t matter if we have different goals (cutting, bulking or maintaining), it&apos;s just about showing up
            and hitting our targets together.
          </p>

          <div className="mt-8 rounded border hairline px-5 py-6">
            <p className="mb-3 text-[12px] font-semibold tracking-[0.2em] text-white/50">CREW CODE</p>
            <CrewActions code={code} />
          </div>

          <div className="mt-8 space-y-3 text-[14.5px] leading-relaxed text-white/70">
            <p>
              <strong className="font-semibold text-white/90">Already have Directive?</strong> Tap OPEN IN DIRECTIVE to accept, or
              go to <strong className="font-semibold text-white/90">Mission Control</strong> and tap{" "}
              <strong className="font-semibold text-white/90">Flight Crew</strong> to enter the code there.
            </p>
            <p>
              <strong className="font-semibold text-white/90">New to Directive?</strong> Tap COPY CODE &amp; GET DIRECTIVE, sign in,
              and paste the code in the welcome pop up (or go to <strong className="font-semibold text-white/90">Mission Control</strong>{" "}
              and tap <strong className="font-semibold text-white/90">Flight Crew</strong> to enter it there).
            </p>
          </div>
        </>
      ) : (
        <DownloadContent />
      )}
    </main>
  );
}
