"use client";

import React, { useState } from "react";

export interface MasonryCardsProps {
  className?: string;
}

const CARDS = [
  { id: 1, title: "Tokens", h: "h-20", tone: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400" },
  { id: 2, title: "Primitives", h: "h-28", tone: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
  { id: 3, title: "Motion", h: "h-16", tone: "bg-amber-500/10 text-amber-600 dark:text-amber-400" },
  { id: 4, title: "Charts", h: "h-24", tone: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400" },
  { id: 5, title: "Blocks", h: "h-24", tone: "bg-rose-500/10 text-rose-600 dark:text-rose-400" },
  { id: 6, title: "MCP", h: "h-16", tone: "bg-violet-500/10 text-violet-600 dark:text-violet-400" },
];

export function MasonryCards({ className = "" }: MasonryCardsProps) {
  const [cols, setCols] = useState<2 | 3>(3);

  return (
    <div className={`w-full max-w-md space-y-3 rounded-2xl border border-zinc-200 bg-white p-4 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="flex items-center justify-between">
        <span className="font-semibold text-zinc-900 dark:text-zinc-100">Masonry Layout</span>
        <div className="flex gap-1">
          {([2, 3] as const).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setCols(n)}
              className={`rounded-md px-2 py-0.5 font-mono text-[11px] ${
                cols === n ? "bg-zinc-900 text-white dark:bg-indigo-500" : "border border-zinc-200 text-zinc-500 dark:border-zinc-800"
              }`}
            >
              {n} cols
            </button>
          ))}
        </div>
      </div>

      <div className={cols === 3 ? "columns-3 gap-2.5 space-y-2.5" : "columns-2 gap-2.5 space-y-2.5"}>
        {CARDS.map((card) => (
          <div
            key={card.id}
            className={`${card.h} break-inside-avoid rounded-xl border border-zinc-200 p-3 font-semibold dark:border-zinc-800 ${card.tone}`}
          >
            {card.title}
          </div>
        ))}
      </div>
    </div>
  );
}
