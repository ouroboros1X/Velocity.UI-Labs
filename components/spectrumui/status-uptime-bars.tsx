"use client";

import React, { useState } from "react";
import { Activity } from "lucide-react";

export interface StatusUptimeBarsProps {
  className?: string;
}

const DAYS = [
  { day: "Dec 5", uptime: "100%", ok: true },
  { day: "Dec 6", uptime: "100%", ok: true },
  { day: "Dec 7", uptime: "100%", ok: true },
  { day: "Dec 8", uptime: "99.4%", ok: false },
  { day: "Dec 9", uptime: "100%", ok: true },
  { day: "Dec 10", uptime: "100%", ok: true },
  { day: "Dec 11", uptime: "100%", ok: true },
  { day: "Dec 12", uptime: "100%", ok: true },
  { day: "Dec 13", uptime: "100%", ok: true },
  { day: "Dec 14", uptime: "100%", ok: true },
  { day: "Dec 15", uptime: "100%", ok: true },
  { day: "Dec 16", uptime: "100%", ok: true },
  { day: "Dec 17", uptime: "100%", ok: true },
  { day: "Dec 18", uptime: "100%", ok: true },
];

export function StatusUptimeBars({ className = "" }: StatusUptimeBarsProps) {
  const [hovered, setHovered] = useState(DAYS[DAYS.length - 1]);

  return (
    <div
      className={`w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-4 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3">
        <span className="inline-flex items-center gap-1.5 font-semibold">
          <Activity className="h-4 w-4 text-emerald-500" />
          Edge API Uptime
        </span>
        <span className="font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
          99.96% (14d)
        </span>
      </div>

      <div className="flex h-7 items-stretch gap-1">
        {DAYS.map((d) => (
          <button
            key={d.day}
            type="button"
            onMouseEnter={() => setHovered(d)}
            onClick={() => setHovered(d)}
            aria-label={`${d.day}: ${d.uptime}`}
            className={`flex-1 rounded-sm transition hover:opacity-80 ${
              d.ok ? "bg-emerald-500" : "bg-amber-500"
            }`}
          />
        ))}
      </div>

      <div className="mt-2.5 flex justify-between text-[11px] text-zinc-500 dark:text-zinc-400">
        <span>{hovered.day}</span>
        <span className="font-mono font-medium">{hovered.uptime}</span>
      </div>
    </div>
  );
}
