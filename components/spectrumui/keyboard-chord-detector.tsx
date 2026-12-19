"use client";

import React, { useState } from "react";
import { Keyboard } from "lucide-react";

export interface KeyboardChordDetectorProps {
  className?: string;
}

const CHORDS = [
  ["⌘", "Shift", "P"],
  ["⌘", "K"],
  ["Ctrl", "Alt", "T"],
  ["Shift", "?"],
];

export function KeyboardChordDetector({ className = "" }: KeyboardChordDetectorProps) {
  const [idx, setIdx] = useState(0);

  return (
    <div
      className={`inline-flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-2.5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <Keyboard className="h-4 w-4 text-indigo-500" />
      <div className="flex items-center gap-1">
        {CHORDS[idx].map((key) => (
          <kbd
            key={key}
            className="rounded-md border border-zinc-300 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] font-semibold shadow-2xs dark:border-zinc-700 dark:bg-zinc-900"
          >
            {key}
          </kbd>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setIdx((i) => (i + 1) % CHORDS.length)}
        className="text-[11px] font-medium text-indigo-600 hover:underline dark:text-indigo-400"
      >
        Next Chord
      </button>
    </div>
  );
}
