"use client";

import React, { useState } from "react";

export interface WatermarkLayerProps {
  defaultText?: string;
  className?: string;
}

export function WatermarkLayer({ defaultText = "VELOCITY UI", className = "" }: WatermarkLayerProps) {
  const [text, setText] = useState(defaultText);
  const [opacity, setOpacity] = useState(14);

  return (
    <div className={`relative w-full max-w-sm overflow-hidden rounded-2xl border border-zinc-200 bg-white p-5 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid grid-cols-3 gap-6 -rotate-12 scale-125 select-none items-center justify-items-center font-mono text-[10px] font-bold tracking-widest text-zinc-900 dark:text-white"
        style={{ opacity: opacity / 100 }}
      >
        {Array.from({ length: 9 }).map((_, idx) => (
          <span key={idx}>{text || "WATERMARK"}</span>
        ))}
      </div>

      <div className="relative z-10 space-y-2.5">
        <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Protected Preview Surface</div>
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            aria-label="Watermark text"
            className="w-36 rounded-lg border border-zinc-200 bg-white/90 px-2.5 py-1 font-mono text-[11px] outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900/90"
          />
          <input
            type="range"
            min={5}
            max={35}
            value={opacity}
            onChange={(e) => setOpacity(Number(e.target.value))}
            aria-label="Watermark opacity"
            className="flex-1 accent-indigo-500"
          />
        </div>
      </div>
    </div>
  );
}
