"use client";

import React, { useState } from "react";

export interface MarqueeStripProps {
  items?: string[];
  className?: string;
}

const DEFAULT_ITEMS = ["Next.js", "TypeScript", "Tailwind CSS", "Radix UI", "Framer Motion", "Velocity MCP"];

export function MarqueeStrip({ items = DEFAULT_ITEMS, className = "" }: MarqueeStripProps) {
  const [reverse, setReverse] = useState(false);

  return (
    <div className={`w-full max-w-md space-y-2.5 rounded-2xl border border-zinc-200 bg-white p-4 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <style>{`
        @keyframes velocityMarqueeX {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
      <div className="flex items-center justify-between">
        <span className="font-semibold text-zinc-900 dark:text-zinc-100">Ecosystem Marquee</span>
        <button
          type="button"
          onClick={() => setReverse((r) => !r)}
          className="rounded-lg border border-zinc-200 px-2 py-0.5 text-[11px] text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900"
        >
          {reverse ? "Reverse" : "Forward"}
        </button>
      </div>

      <div className="group relative overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50 py-3 dark:border-zinc-800 dark:bg-zinc-900">
        <div
          className="flex w-max gap-3 group-hover:[animation-play-state:paused]"
          style={{
            animation: `velocityMarqueeX 14s linear infinite ${reverse ? "reverse" : "normal"}`,
          }}
        >
          {[...items, ...items].map((item, idx) => (
            <span
              key={idx}
              className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 font-medium text-zinc-800 shadow-xs dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
