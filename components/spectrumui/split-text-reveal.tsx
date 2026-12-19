"use client";

import React, { useState } from "react";

export interface SplitTextRevealProps {
  text?: string;
  className?: string;
}

export function SplitTextReveal({
  text = "Crafted for Velocity.",
  className = "",
}: SplitTextRevealProps) {
  const [run, setRun] = useState(0);
  const chars = Array.from(text);

  return (
    <div className={`inline-flex flex-col items-start gap-3 rounded-2xl border border-zinc-200 bg-white px-5 py-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <style>{`
        @keyframes velocityCharRise {
          0% { opacity: 0; transform: translateY(12px); filter: blur(4px); }
          100% { opacity: 1; transform: translateY(0); filter: blur(0); }
        }
      `}</style>
      <div key={run} className="flex flex-wrap text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
        {chars.map((ch, idx) => (
          <span
            key={idx}
            className="inline-block"
            style={{
              opacity: 0,
              animation: "velocityCharRise 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards",
              animationDelay: `${idx * 28}ms`,
            }}
          >
            {ch === " " ? "\u00A0" : ch}
          </span>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setRun((r) => r + 1)}
        className="rounded-lg border border-zinc-200 px-2.5 py-1 text-[11px] font-medium text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900"
      >
        Replay split reveal
      </button>
    </div>
  );
}
