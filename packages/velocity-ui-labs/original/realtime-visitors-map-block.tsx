"use client";

import React, { useState } from "react";
import { Globe2 } from "lucide-react";

export type RealtimeVisitorsMapBlockVariant = "Regions" | "Compact";

export interface RealtimeVisitorsMapBlockProps {
  variant?: RealtimeVisitorsMapBlockVariant;
  className?: string;
}

const REGIONS = [
  { name: "North America", visitors: 1420, share: 48 },
  { name: "Europe", visitors: 890, share: 30 },
  { name: "Asia Pacific", visitors: 480, share: 16 },
  { name: "Latin America", visitors: 175, share: 6 },
];

export function RealtimeVisitorsMapBlock({
  variant = "Regions",
  className = "",
}: RealtimeVisitorsMapBlockProps) {
  const [selected, setSelected] = useState(REGIONS[0].name);

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-4">
        <span className="inline-flex items-center gap-2 text-sm font-semibold">
          <Globe2 className="h-4 w-4 text-sky-500" />
          Realtime Active Visitors ({variant})
        </span>
        <span className="font-mono font-semibold text-emerald-500">2,965 online</span>
      </div>

      <div className="space-y-2.5">
        {REGIONS.map((r) => (
          <button
            key={r.name}
            type="button"
            onClick={() => setSelected(r.name)}
            className={`block w-full rounded-xl border p-2.5 text-left transition ${
              selected === r.name
                ? "border-sky-500 bg-sky-500/10"
                : "border-zinc-200 dark:border-zinc-800"
            }`}
          >
            <div className="flex justify-between">
              <span className="font-semibold">{r.name}</span>
              <span className="font-mono">{r.visitors.toLocaleString()} ({r.share}%)</span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
              <div className="h-full rounded-full bg-sky-500" style={{ width: `${r.share}%` }} />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
