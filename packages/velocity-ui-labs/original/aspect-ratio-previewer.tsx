"use client";

import React, { useState } from "react";
import { Grid, Maximize2 } from "lucide-react";

export interface AspectRatioPreviewerProps {
  className?: string;
}

const RATIOS = [
  { label: "16:9", dims: "1920 × 1080", w: 16, h: 9 },
  { label: "4:3", dims: "1600 × 1200", w: 4, h: 3 },
  { label: "1:1", dims: "1080 × 1080", w: 1, h: 1 },
  { label: "21:9", dims: "2560 × 1080", w: 21, h: 9 },
];

export function AspectRatioPreviewer({ className = "" }: AspectRatioPreviewerProps) {
  const [selected, setSelected] = useState(RATIOS[0]);
  const [showGrid, setShowGrid] = useState(true);

  return (
    <div
      className={`w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-4 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <Maximize2 className="h-4 w-4 text-fuchsia-500" />
          <span>Aspect Ratio Frame</span>
        </div>
        <button
          type="button"
          onClick={() => setShowGrid((g) => !g)}
          className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium ${
            showGrid
              ? "border-fuchsia-500 bg-fuchsia-500/10 text-fuchsia-600 dark:text-fuchsia-300"
              : "border-zinc-200 text-zinc-500 dark:border-zinc-800"
          }`}
        >
          <Grid className="h-3 w-3" />
          Safe Grid
        </button>
      </div>

      <div className="flex h-40 items-center justify-center rounded-xl bg-zinc-100 p-3 dark:bg-zinc-900">
        <div
          className="relative flex items-center justify-center rounded-lg border-2 border-fuchsia-500/70 bg-gradient-to-br from-fuchsia-500/20 to-indigo-500/20 transition-all duration-200"
          style={{
            aspectRatio: `${selected.w} / ${selected.h}`,
            height: selected.w >= selected.h ? "auto" : "100%",
            width: selected.w >= selected.h ? "82%" : "auto",
            maxHeight: "100%",
          }}
        >
          {showGrid && (
            <div className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3">
              {Array.from({ length: 9 }).map((_, idx) => (
                <div key={idx} className="border border-fuchsia-500/20" />
              ))}
            </div>
          )}
          <div className="relative text-center">
            <div className="font-mono text-sm font-bold">{selected.label}</div>
            <div className="text-[10px] text-zinc-600 dark:text-zinc-300">{selected.dims}</div>
          </div>
        </div>
      </div>

      <div className="mt-3 flex gap-1.5">
        {RATIOS.map((r) => (
          <button
            key={r.label}
            type="button"
            onClick={() => setSelected(r)}
            className={`flex-1 rounded-lg py-1.5 text-xs font-medium transition ${
              selected.label === r.label
                ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950"
                : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-400"
            }`}
          >
            {r.label}
          </button>
        ))}
      </div>
    </div>
  );
}
