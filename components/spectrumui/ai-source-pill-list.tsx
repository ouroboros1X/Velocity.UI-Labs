"use client";

import React, { useState } from "react";
import { ExternalLink } from "lucide-react";

export interface AiSourcePillListProps {
  className?: string;
}

const CITATIONS = [
  { id: 1, domain: "velocity-ui-labs.vercel.app/docs", title: "Accessible Dialog & Combobox Patterns" },
  { id: 2, domain: "velocity-ui-labs.vercel.app/mcp", title: "Color Picker & Alpha Slider Controls" },
  { id: 3, domain: "velocity-ui-labs.vercel.app/velocity-1", title: "SVG Text Morphing & Scratch Reveal" },
];

export function AiSourcePillList({ className = "" }: AiSourcePillListProps) {
  const [activeId, setActiveId] = useState(1);
  const current = CITATIONS.find((c) => c.id === activeId) ?? CITATIONS[0];

  return (
    <div className={`w-full max-w-sm space-y-2.5 rounded-2xl border border-zinc-200 bg-white p-4 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="flex flex-wrap gap-1.5">
        {CITATIONS.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setActiveId(c.id)}
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[10px] transition ${
              activeId === c.id
                ? "border-indigo-500 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400"
                : "border-zinc-200 text-zinc-600 dark:border-zinc-800 dark:text-zinc-400"
            }`}
          >
            <span>[{c.id}]</span>
            <span>{c.domain}</span>
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between rounded-xl bg-zinc-50 px-3 py-2.5 dark:bg-zinc-900">
        <div>
          <div className="font-semibold text-zinc-900 dark:text-zinc-100">{current.title}</div>
          <div className="font-mono text-[10px] text-zinc-500">{current.domain}</div>
        </div>
        <ExternalLink className="h-3.5 w-3.5 text-zinc-400" />
      </div>
    </div>
  );
}
