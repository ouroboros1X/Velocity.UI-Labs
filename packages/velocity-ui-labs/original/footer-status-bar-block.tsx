"use client";

import React, { useState } from "react";

export type FooterStatusBarBlockVariant = "Bar" | "Compact";

export interface FooterStatusBarBlockProps {
  variant?: FooterStatusBarBlockVariant;
  className?: string;
}

const REGIONS = ["iad1 (US East)", "fra1 (EU Central)", "bom1 (IN West)"] as const;

export function FooterStatusBarBlock({
  variant = "Bar",
  className = "",
}: FooterStatusBarBlockProps) {
  const [regionIdx, setRegionIdx] = useState(0);

  return (
    <footer
      className={`flex w-full flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-xs text-zinc-600 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 ${className}`}
    >
      <div className="flex items-center gap-3">
        <span className="inline-flex items-center gap-1.5 font-medium text-emerald-600 dark:text-emerald-400">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          All Systems Operational
        </span>
        <span className="text-zinc-300 dark:text-zinc-700">|</span>
        <button
          type="button"
          onClick={() => setRegionIdx((i) => (i + 1) % REGIONS.length)}
          className="font-mono text-[11px] hover:text-zinc-900 dark:hover:text-zinc-100"
        >
          Region: {REGIONS[regionIdx]}
        </button>
      </div>

      <div className="flex items-center gap-3 text-[11px]">
        <span className="rounded bg-zinc-100 px-2 py-0.5 font-mono dark:bg-zinc-900">
          v2.20.0 · {variant}
        </span>
        <span>Docs</span>
        <span>Privacy</span>
      </div>
    </footer>
  );
}
