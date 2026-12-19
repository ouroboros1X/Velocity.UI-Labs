"use client";

import React, { useEffect, useState } from "react";

export interface GlyphMatrixProps {
  cols?: number;
  rows?: number;
  mode?: "wave" | "pulse" | "rain";
  className?: string;
}

export function GlyphMatrix({
  cols = 14,
  rows = 6,
  mode: initialMode = "wave",
  className = "",
}: GlyphMatrixProps) {
  const [mode, setMode] = useState<"wave" | "pulse" | "rain">(initialMode);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 160);
    return () => clearInterval(id);
  }, []);

  const isLit = (r: number, c: number) => {
    if (mode === "wave") {
      const target = Math.round((Math.sin((c + tick) * 0.55) + 1) * ((rows - 1) / 2));
      return r === target || Math.abs(r - target) === 1;
    }
    if (mode === "pulse") {
      const cx = (cols - 1) / 2;
      const cy = (rows - 1) / 2;
      const dist = Math.hypot(c - cx, r - cy);
      return Math.abs((dist % 4) - (tick % 4)) < 1.1;
    }
    return (r - tick + c * 2) % rows === 0;
  };

  return (
    <div className={`inline-flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-zinc-950 p-4 text-white shadow-sm dark:border-zinc-800 ${className}`}>
      <div className="flex items-center justify-between gap-4">
        <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">Glyph Matrix</span>
        <div className="flex gap-1">
          {(["wave", "pulse", "rain"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`rounded px-2 py-0.5 text-[10px] font-medium capitalize ${
                mode === m ? "bg-emerald-500 text-zinc-950" : "bg-zinc-900 text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {Array.from({ length: rows }).map((_, r) =>
          Array.from({ length: cols }).map((__, c) => {
            const lit = isLit(r, c);
            return (
              <span
                key={`${r}-${c}`}
                className={`h-2.5 w-2.5 rounded-sm transition-all duration-150 ${
                  lit ? "scale-100 bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.75)]" : "scale-90 bg-zinc-800/80"
                }`}
              />
            );
          }),
        )}
      </div>
    </div>
  );
}
