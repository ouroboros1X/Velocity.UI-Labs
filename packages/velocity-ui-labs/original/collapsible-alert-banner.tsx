"use client";

import React, { useState } from "react";
import { ChevronDown, Info, X } from "lucide-react";

export interface CollapsibleAlertBannerProps {
  className?: string;
}

export function CollapsibleAlertBanner({ className = "" }: CollapsibleAlertBannerProps) {
  const [expanded, setExpanded] = useState(true);
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) {
    return (
      <button
        type="button"
        onClick={() => setDismissed(false)}
        className="rounded-xl border border-zinc-200 px-3 py-1.5 text-xs text-zinc-500 dark:border-zinc-800"
      >
        Restore Alert Banner
      </button>
    );
  }

  return (
    <div
      className={`w-full max-w-md rounded-2xl border border-sky-500/30 bg-sky-500/10 p-3.5 text-xs text-zinc-900 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-semibold text-sky-700 dark:text-sky-300">
          <Info className="h-4 w-4" />
          <span>Registry v2.22 Available</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            aria-label="Toggle details"
            className="rounded p-1 hover:bg-sky-500/15"
          >
            <ChevronDown className={`h-3.5 w-3.5 transition ${expanded ? "rotate-180" : ""}`} />
          </button>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Dismiss alert"
            className="rounded p-1 hover:bg-sky-500/15"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
      {expanded && (
        <p className="mt-2 text-[11px] leading-relaxed text-zinc-700 dark:text-zinc-300">
          Includes 30 new standalone components with zero path-alias dependencies and full dark mode parity.
        </p>
      )}
    </div>
  );
}
