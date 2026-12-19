"use client";

import React, { useEffect, useState } from "react";
import { Mic, Square } from "lucide-react";

export interface VoiceWaveformBarProps {
  bars?: number;
  className?: string;
}

export function VoiceWaveformBar({ bars = 18, className = "" }: VoiceWaveformBarProps) {
  const [active, setActive] = useState(true);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => setPhase((p) => p + 1), 130);
    return () => clearInterval(id);
  }, [active]);

  return (
    <div className={`inline-flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-3 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <button
        type="button"
        onClick={() => setActive((a) => !a)}
        aria-label={active ? "Stop recording" : "Start recording"}
        className={`flex h-8 w-8 items-center justify-center rounded-full text-white transition ${
          active ? "bg-rose-500 hover:bg-rose-400" : "bg-indigo-600 hover:bg-indigo-500"
        }`}
      >
        {active ? <Square className="h-3.5 w-3.5 fill-current" /> : <Mic className="h-4 w-4" />}
      </button>

      <div className="flex h-8 items-center gap-1">
        {Array.from({ length: bars }).map((_, idx) => {
          const height = active
            ? 24 + Math.round(((Math.sin((idx + phase) * 0.7) + 1) / 2) * 72)
            : 22;
          return (
            <span
              key={idx}
              className="w-1 rounded-full bg-indigo-500 transition-all duration-150"
              style={{ height: `${height}%`, opacity: active ? 0.9 : 0.35 }}
            />
          );
        })}
      </div>

      <span className="font-mono text-[11px] text-zinc-500">{active ? "LIVE" : "IDLE"}</span>
    </div>
  );
}
