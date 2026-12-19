"use client";

import React, { useState } from "react";

export interface FallingTextPhysicsProps {
  words?: string[];
  className?: string;
}

const DEFAULT_WORDS = ["React", "TypeScript", "Motion", "Tailwind", "Accessible", "MCP"];

export function FallingTextPhysics({ words = DEFAULT_WORDS, className = "" }: FallingTextPhysicsProps) {
  const [dropped, setDropped] = useState(false);

  return (
    <div className={`w-full max-w-sm space-y-3 rounded-2xl border border-zinc-200 bg-white p-4 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="flex items-center justify-between">
        <span className="font-semibold text-zinc-900 dark:text-zinc-100">Gravity Word Chips</span>
        <button
          type="button"
          onClick={() => setDropped((d) => !d)}
          className="rounded-lg border border-zinc-200 px-2.5 py-1 text-[11px] font-medium dark:border-zinc-800"
        >
          {dropped ? "Reset" : "Drop words"}
        </button>
      </div>

      <div className="flex h-28 flex-wrap items-start gap-2 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-900">
        {words.map((w, idx) => (
          <span
            key={w}
            style={{
              transform: dropped ? `translateY(58px) rotate(${(idx % 2 === 0 ? 1 : -1) * (6 + idx * 3)}deg)` : "translateY(0) rotate(0deg)",
              transitionDelay: `${idx * 45}ms`,
            }}
            className="inline-block rounded-lg border border-zinc-200 bg-white px-2.5 py-1 font-medium text-zinc-800 shadow-2xs transition-transform duration-500 ease-out dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200"
          >
            {w}
          </span>
        ))}
      </div>
    </div>
  );
}
