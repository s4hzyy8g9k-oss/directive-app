"use client";

import { useEffect, useState } from "react";
import { launch } from "@/app/content";

type Phase = "before" | "today" | "after";

// Compares the visitor's local calendar date with the launch date (YYYY-MM-DD strings compare in date order).
function phaseNow(): Phase {
  const d = new Date();
  const today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  if (today < launch.date) return "before";
  if (today === launch.date) return "today";
  return "after";
}

// New Year's Day launch announcement. The server renders the "before" copy; the visitor's own clock then picks the
// right phase, so the page never shows launch-day copy early. "compact" is the one-line version used on /download.
export default function LaunchBanner({ compact = false }: { compact?: boolean }) {
  const [phase, setPhase] = useState<Phase>("before");
  useEffect(() => setPhase(phaseNow()), []);
  if (phase === "after") return null;
  const copy = launch[phase];

  if (compact) {
    return (
      <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/[0.06] px-3.5 py-1.5 text-[13px] text-white/85">
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_10px_#C5A059]" />
        {copy.headline}
      </p>
    );
  }

  // One line at every width: phones show the headline and button, wider screens add the kicker, then the body.
  return (
    <aside aria-label="Launch announcement" className="relative border-b border-gold/20 bg-navy/80">
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-3 whitespace-nowrap px-4 py-2 sm:gap-4 sm:px-8">
        <span className="hidden items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-gold sm:inline-flex">
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_10px_#C5A059]" />
          {copy.kicker}
        </span>
        <span className="text-[12.5px] font-semibold text-white">{copy.headline}</span>
        <span className="hidden text-[12.5px] text-white/65 lg:inline">{copy.body}</span>
        <a
          href={launch.href}
          className="shrink-0 rounded-full border border-gold/50 px-3 py-1 text-[11.5px] font-semibold text-gold transition-colors hover:bg-gold hover:text-obsidian"
        >
          {launch.cta}
        </a>
      </div>
    </aside>
  );
}
