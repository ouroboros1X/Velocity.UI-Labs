"use client";

import React, { useState } from "react";
import { Pause, Play } from "lucide-react";

export interface AudioWaveformMiniProps {
  className?: string;
}

const BARS = [35, 68, 52, 85, 92, 60, 44, 78, 95, 50, 38, 72, 62, 40];

export function AudioWaveformMini({ className = "" }: AudioWaveformMiniProps) {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(6);

  return (
    <div
      className={`inline-flex w-full max-w-xs items-center gap-3 rounded-2xl border border-zinc-200 bg-white p-3 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <button
        type="button"
        onClick={() => setPlaying((p) => !p)}
        aria-label={playing ? "Pause voice note" : "Play voice note"}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-white hover:bg-indigo-500"
      >
        {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
      </button>

      <div className="flex h-7 flex-1 items-center gap-1">
        {BARS.map((h, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setProgress(i)}
            className={`flex-1 rounded-full transition-all ${
              i <= progress ? "bg-indigo-500" : "bg-zinc-200 dark:bg-zinc-800"
            }`}
            style={{ height: `${h}%` }}
          />
        ))}
      </div>

      <span className="font-mono text-[11px] text-zinc-500">0:14</span>
    </div>
  );
}
