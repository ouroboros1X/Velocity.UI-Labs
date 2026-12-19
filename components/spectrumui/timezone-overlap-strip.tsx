"use client";

import React, { useState } from "react";
import { Globe2 } from "lucide-react";

export interface TimezoneOverlapStripProps {
  className?: string;
}

const CITIES = [
  { city: "San Francisco", offset: -8 },
  { city: "New York", offset: -5 },
  { city: "London", offset: 0 },
  { city: "Bengaluru", offset: 5.5 },
];

export function TimezoneOverlapStrip({ className = "" }: TimezoneOverlapStripProps) {
  const [utcHour, setUtcHour] = useState(14);

  const formatLocal = (offset: number) => {
    const raw = (utcHour + offset + 24) % 24;
    const h = Math.floor(raw);
    const m = raw % 1 === 0.5 ? "30" : "00";
    const inWork = raw >= 9 && raw <= 18;
    return {
      time: `${String(h).padStart(2, "0")}:${m}`,
      inWork,
    };
  };

  return (
    <div
      className={`w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-4 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <Globe2 className="h-4 w-4 text-sky-500" />
          <span>Team Timezone Overlap</span>
        </div>
        <span className="font-mono text-[11px] text-zinc-500">{String(utcHour).padStart(2, "0")}:00 UTC</span>
      </div>

      <input
        type="range"
        min={0}
        max={23}
        value={utcHour}
        onChange={(e) => setUtcHour(Number(e.target.value))}
        className="w-full accent-sky-500"
      />

      <div className="mt-3 space-y-2">
        {CITIES.map((c) => {
          const { time, inWork } = formatLocal(c.offset);
          return (
            <div
              key={c.city}
              className="flex items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs dark:border-zinc-800 dark:bg-zinc-900/60"
            >
              <span className="font-medium">{c.city}</span>
              <div className="flex items-center gap-2">
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                    inWork
                      ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                      : "bg-zinc-200 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                  }`}
                >
                  {inWork ? "Working" : "Off-hours"}
                </span>
                <span className="font-mono font-semibold tabular-nums">{time}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
