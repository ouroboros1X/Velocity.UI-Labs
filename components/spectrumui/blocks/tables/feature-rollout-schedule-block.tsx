"use client";

import React, { useState } from "react";
import { CalendarClock, Pause, Play } from "lucide-react";

export type FeatureRolloutScheduleBlockVariant = "Schedule" | "Compact";

export interface FeatureRolloutScheduleBlockProps {
  variant?: FeatureRolloutScheduleBlockVariant;
  className?: string;
}

const INITIAL = [
  { id: "r1", flag: "edge_streaming_v2", cohort: "Beta (25%)", date: "Dec 20, 14:00 UTC", active: true },
  { id: "r2", flag: "new_billing_portal", cohort: "Enterprise (100%)", date: "Dec 22, 09:00 UTC", active: false },
];

export function FeatureRolloutScheduleBlock({
  variant = "Schedule",
  className = "",
}: FeatureRolloutScheduleBlockProps) {
  const [rows, setRows] = useState(INITIAL);

  const toggle = (id: string) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, active: !r.active } : r)));
  };

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center gap-2 pb-3.5 text-sm font-semibold">
        <CalendarClock className="h-4 w-4 text-indigo-500" />
        <span>Scheduled Feature Rollouts ({variant})</span>
      </div>

      <div className="space-y-2">
        {rows.map((r) => (
          <div
            key={r.id}
            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div>
              <code className="font-mono font-semibold">{r.flag}</code>
              <div className="text-[11px] text-zinc-500">
                {r.cohort} · {r.date}
              </div>
            </div>
            <button
              type="button"
              onClick={() => toggle(r.id)}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                r.active
                  ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                  : "bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
              }`}
            >
              {r.active ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              {r.active ? "Scheduled" : "Paused"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
