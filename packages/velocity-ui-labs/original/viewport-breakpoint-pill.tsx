"use client";

import React, { useState } from "react";
import { MonitorSmartphone } from "lucide-react";

export interface ViewportBreakpointPillProps {
  className?: string;
}

const BREAKPOINTS = [
  { key: "sm", min: "640px" },
  { key: "md", min: "768px" },
  { key: "lg", min: "1024px" },
  { key: "xl", min: "1280px" },
  { key: "2xl", min: "1536px" },
] as const;

export function ViewportBreakpointPill({ className = "" }: ViewportBreakpointPillProps) {
  const [selected, setSelected] = useState<(typeof BREAKPOINTS)[number]>(BREAKPOINTS[2]);

  return (
    <div
      className={`inline-flex flex-wrap items-center gap-2 rounded-2xl border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <MonitorSmartphone className="h-3.5 w-3.5 text-sky-500" />
      <div className="flex gap-1">
        {BREAKPOINTS.map((bp) => (
          <button
            key={bp.key}
            type="button"
            onClick={() => setSelected(bp)}
            className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold ${
              selected.key === bp.key
                ? "bg-sky-600 text-white"
                : "bg-zinc-100 text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400"
            }`}
          >
            {bp.key}
          </button>
        ))}
      </div>
      <span className="font-mono text-[11px] text-zinc-500">@media (min-width: {selected.min})</span>
    </div>
  );
}
