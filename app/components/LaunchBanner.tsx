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

  return (
    <aside aria-label="Launch announcement" className="relative border-b border-gold/20 bg-navy/80">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-5 py-3.5 text-center sm:flex-row sm:justify-center sm:gap-5 sm:px-8 sm:text-left">
        <div className="flex flex-col items-center gap-1 sm:flex-row sm:items-baseline sm:gap-3">
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_10px_#C5A059]" />
            {copy.kicker}
          </span>
          <span className="text-[14.5px] font-semibold text-white">{copy.headline}</span>
          <span className="text-[13.5px] text-white/65">{copy.body}</span>
        </div>
        <a
          href={launch.href}
          className="shrink-0 rounded-full border border-gold/50 px-4 py-1.5 text-[12.5px] font-semibold text-gold transition-colors hover:bg-gold hover:text-obsidian"
        >
          {launch.cta}
        </a>
      </div>
    </aside>
  );
}
