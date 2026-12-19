"use client";

import React, { useState } from "react";

export interface RatingEmojiFeedbackProps {
  className?: string;
}

const MOODS = [
  { emoji: "😞", label: "Frustrated" },
  { emoji: "😕", label: "Confused" },
  { emoji: "😐", label: "Okay" },
  { emoji: "🙂", label: "Good" },
  { emoji: "🤩", label: "Loved it" },
] as const;

export function RatingEmojiFeedback({ className = "" }: RatingEmojiFeedbackProps) {
  const [idx, setIdx] = useState(4);

  return (
    <div
      className={`w-full max-w-xs rounded-2xl border border-zinc-200 bg-white p-4 text-center text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="font-semibold">How was the setup experience?</div>
      <div className="mt-3 flex justify-center gap-2">
        {MOODS.map((m, i) => (
          <button
            key={m.label}
            type="button"
            aria-label={m.label}
            onClick={() => setIdx(i)}
            className={`flex h-9 w-9 items-center justify-center rounded-xl border text-lg transition ${
              idx === i
                ? "scale-110 border-indigo-500 bg-indigo-500/10"
                : "border-zinc-200 opacity-60 hover:opacity-100 dark:border-zinc-800"
            }`}
          >
            {m.emoji}
          </button>
        ))}
      </div>
      <div className="mt-2 text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
        {MOODS[idx].label}
      </div>
    </div>
  );
}
