"use client";

import { useState } from "react";

// COPY CODE & GET DIRECTIVE copies the code first, then opens /download, which picks the App Store or Google Play.
export default function CrewActions({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      return true;
    } catch {
      return false;
    }
  }

  async function copyAndGet() {
    await copy();
    window.location.href = "/download";
  }

  async function copyOnly() {
    if (await copy()) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <>
      <div className="flex flex-wrap items-center gap-4">
        <span className="font-mono text-[44px] font-semibold tracking-[0.18em] text-white sm:text-[52px]" aria-label={`Crew code ${code.split("").join(" ")}`}>
          {`${code.slice(0, 3)}-${code.slice(3)}`}
        </span>
        <button type="button" onClick={copyOnly} className="rounded border border-gold/60 px-4 py-2 text-[12.5px] font-semibold tracking-[0.12em] text-gold hover:bg-gold/10">
          {copied ? "COPIED" : "COPY CODE"}
        </button>
      </div>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <button type="button" onClick={copyAndGet} className="flex w-full items-center justify-center rounded border border-gold bg-gold px-5 py-4 text-[14px] font-semibold tracking-[0.08em] text-space hover:brightness-110 sm:w-auto">
          COPY CODE &amp; GET DIRECTIVE
        </button>
        <a href={`directive://crew/${code}`} className="flex w-full items-center justify-center rounded border border-gold/60 px-5 py-4 text-[14px] font-semibold tracking-[0.08em] text-gold hover:bg-gold/10 sm:w-auto">
          OPEN IN DIRECTIVE
        </a>
      </div>
    </>
  );
}
