"use client";

import React, { useState } from "react";
import { Activity } from "lucide-react";

export type ApiLatencyHeatmapBlockVariant = "Grid" | "Compact";

export interface ApiLatencyHeatmapBlockProps {
  variant?: ApiLatencyHeatmapBlockVariant;
  className?: string;
}

const REGIONS = [
  { name: "iad1", cells: [14, 15, 18, 14, 13, 16, 15] },
  { name: "fra1", cells: [22, 24, 48, 25, 21, 23, 22] },
  { name: "bom1", cells: [29, 31, 28, 64, 30, 29, 27] },
];

export function ApiLatencyHeatmapBlock({
  variant = "Grid",
  className = "",
}: ApiLatencyHeatmapBlockProps) {
  const [selected, setSelected] = useState<{ region: string; ms: number }>({ region: "iad1", ms: 14 });

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3.5">
        <span className="inline-flex items-center gap-2 text-sm font-semibold">
          <Activity className="h-4 w-4 text-emerald-500" />
          7-Day Regional Latency ({variant})
        </span>
        <span className="font-mono text-[11px] text-zinc-500">
          {selected.region}: {selected.ms}ms
        </span>
      </div>

      <div className="space-y-2">
        {REGIONS.map((r) => (
          <div key={r.name} className="flex items-center gap-2">
            <span className="w-10 font-mono text-[11px] text-zinc-500">{r.name}</span>
            <div className="grid flex-1 grid-cols-7 gap-1.5">
              {r.cells.map((ms, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelected({ region: r.name, ms })}
                  className={`h-7 rounded-md font-mono text-[10px] font-semibold text-white transition hover:opacity-85 ${
                    ms > 50 ? "bg-rose-500" : ms > 30 ? "bg-amber-500" : "bg-emerald-500"
                  }`}
                >
                  {ms}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
