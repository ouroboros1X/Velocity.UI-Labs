"use client";

import React, { useState } from "react";
import { BookOpen } from "lucide-react";

export interface ReadingTimeBadgeProps {
  className?: string;
}

const PRESETS = [180, 220, 260] as const;

export function ReadingTimeBadge({ className = "" }: ReadingTimeBadgeProps) {
  const [words, setWords] = useState(1120);
  const [wpm, setWpm] = useState<(typeof PRESETS)[number]>(220);

  const minutes = Math.max(1, Math.ceil(words / wpm));

  return (
    <div
      className={`inline-flex flex-wrap items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-2.5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <span className="inline-flex items-center gap-1.5 font-semibold">
        <BookOpen className="h-3.5 w-3.5 text-amber-500" />
        {minutes} min read
      </span>
      <span className="text-zinc-400">·</span>
      <button
        type="button"
        onClick={() => setWords((w) => (w === 1120 ? 2450 : 1120))}
        className="font-mono text-[11px] text-zinc-600 hover:underline dark:text-zinc-300"
      >
        {words.toLocaleString()} words
      </button>
      <div className="flex items-center gap-1 rounded-lg bg-zinc-100 p-0.5 dark:bg-zinc-900">
        {PRESETS.map((speed) => (
          <button
            key={speed}
            type="button"
            onClick={() => setWpm(speed)}
            className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${
              wpm === speed
                ? "bg-white text-zinc-900 shadow-2xs dark:bg-zinc-800 dark:text-zinc-100"
                : "text-zinc-500"
            }`}
          >
            {speed}wpm
          </button>
        ))}
      </div>
    </div>
  );
}
