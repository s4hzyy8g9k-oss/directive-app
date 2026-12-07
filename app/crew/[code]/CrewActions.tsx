"use client";

import { useState } from "react";

// Ray's spec (2026-12-07): two solid buttons. GO TO DIRECTIVE copies the code, tries to open the app, and if the
// app doesn't open within about 1.2 s sends the person to the right store (Ray's standing rule: never App Store only).
// COPY CODE is for someone who just installed the app and came back after signing in.

async function copy(code: string) {
  try {
    await navigator.clipboard.writeText(code);
    return true;
  } catch {
    return false;
  }
}

function goToDirective(code: string, googlePlay: string) {
  const ua = navigator.userAgent;
  if (/android/i.test(ua)) {
    // Android: an intent link opens the app when installed and otherwise goes straight to Google Play,
    // with no "can't open" error in Chrome.
    const fallback = encodeURIComponent(googlePlay || `${location.origin}/download`);
    location.href = `intent://crew/${code}#Intent;scheme=directive;package=com.directivefitness.directive;S.browser_fallback_url=${fallback};end`;
    return;
  }
  // iPhone and everything else: try the app, then fall back to /download (App Store on iPhone, both stores elsewhere).
  const started = Date.now();
  const timer = window.setTimeout(() => {
    if (document.visibilityState !== "hidden" && Date.now() - started < 5000) location.href = "/download";
  }, 1200);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") window.clearTimeout(timer);
  }, { once: true });
  location.href = `directive://crew/${code}`;
}

const btn = "flex w-full items-center justify-center rounded border px-5 py-4 text-[14px] font-semibold tracking-[0.08em]";

export default function CrewActions({ code, googlePlay }: { code: string; googlePlay: string }) {
  const [copied, setCopied] = useState(false);

  async function onGo() {
    await copy(code);
    goToDirective(code, googlePlay);
  }

  async function onCopy() {
    if (await copy(code)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <>
      <span className="block font-mono text-[44px] font-semibold tracking-[0.18em] text-white sm:text-[52px]" aria-label={`Crew code ${code.split("").join(" ")}`}>
        {`${code.slice(0, 3)}-${code.slice(3)}`}
      </span>
      <div className="mt-6 flex flex-col gap-3 sm:max-w-sm">
        <button type="button" onClick={onGo} className={`${btn} border-gold bg-gold text-space hover:brightness-110`}>
          GO TO DIRECTIVE
        </button>
        <button type="button" onClick={onCopy} aria-live="polite" className={`${btn} border-white/25 bg-[#1E293B] text-white hover:bg-[#273449]`}>
          {copied ? "COPIED ✓" : "COPY CODE"}
        </button>
      </div>
    </>
  );
}
