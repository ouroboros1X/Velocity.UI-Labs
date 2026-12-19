"use client";

import React, { useState } from "react";
import { CalendarClock } from "lucide-react";

export interface CronNextRunsProps {
  className?: string;
}

const SCHEDULES = {
  Hourly: { expr: "0 * * * *", runs: ["22:00 UTC", "23:00 UTC", "00:00 UTC", "01:00 UTC"] },
  Daily: { expr: "0 9 * * *", runs: ["Dec 19, 09:00", "Dec 20, 09:00", "Dec 21, 09:00", "Dec 22, 09:00"] },
  Weekly: { expr: "0 9 * * 1", runs: ["Mon Dec 21", "Mon Dec 28", "Mon Jan 04", "Mon Jan 11"] },
} as const;

type ScheduleKey = keyof typeof SCHEDULES;

export function CronNextRuns({ className = "" }: CronNextRunsProps) {
  const [key, setKey] = useState<ScheduleKey>("Hourly");
  const current = SCHEDULES[key];

  return (
    <div
      className={`w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-4 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <CalendarClock className="h-4 w-4 text-indigo-500" />
          <span>Upcoming Cron Runs</span>
        </div>
        <code className="rounded bg-zinc-100 px-2 py-0.5 font-mono text-[11px] dark:bg-zinc-900">
          {current.expr}
        </code>
      </div>

      <div className="flex gap-1 pb-3">
        {(Object.keys(SCHEDULES) as ScheduleKey[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setKey(k)}
            className={`flex-1 rounded-lg py-1 text-xs font-medium ${
              key === k
                ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950"
                : "bg-zinc-100 text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400"
            }`}
          >
            {k}
          </button>
        ))}
      </div>

      <div className="space-y-1.5">
        {current.runs.map((r, i) => (
          <div
            key={r}
            className="flex items-center justify-between rounded-lg bg-zinc-50 px-3 py-1.5 text-xs dark:bg-zinc-900"
          >
            <span className="text-zinc-400">Run #{i + 1}</span>
            <span className="font-mono font-medium">{r}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
