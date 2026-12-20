"use client";

import React, { useState } from "react";
import { Gauge } from "lucide-react";

export type UsageTierOverageBlockVariant = "Metered" | "Compact";

export interface UsageTierOverageBlockProps {
  variant?: UsageTierOverageBlockVariant;
  className?: string;
}

const METERS = [
  { name: "Edge Bandwidth", used: 620, included: 500, rate: "$0.10 / GB" },
  { name: "Build Minutes", used: 1800, included: 3000, rate: "$0.01 / min" },
  { name: "Monthly Active Users", used: 12400, included: 10000, rate: "$0.005 / MAU" },
];

export function UsageTierOverageBlock({
  variant = "Metered",
  className = "",
}: UsageTierOverageBlockProps) {
  const [showOverageOnly, setShowOverageOnly] = useState(false);

  const visible = showOverageOnly ? METERS.filter((m) => m.used > m.included) : METERS;

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3.5">
        <span className="inline-flex items-center gap-2 text-sm font-semibold">
          <Gauge className="h-4 w-4 text-amber-500" />
          Metered Quotas ({variant})
        </span>
        <button
          type="button"
          onClick={() => setShowOverageOnly((s) => !s)}
          className="rounded-lg border border-zinc-200 px-2.5 py-1 text-[11px] font-medium dark:border-zinc-800"
        >
          {showOverageOnly ? "Show All" : "Overages Only"}
        </button>
      </div>

      <div className="space-y-3">
        {visible.map((m) => {
          const pct = Math.min(100, Math.round((m.used / m.included) * 100));
          const over = m.used > m.included;
          return (
            <div key={m.name}>
              <div className="flex justify-between">
                <span className="font-semibold">{m.name}</span>
                <span className="font-mono text-zinc-500">
                  {m.used.toLocaleString()} / {m.included.toLocaleString()} ({m.rate})
                </span>
              </div>
              <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                <div
                  className={`h-full rounded-full ${over ? "bg-amber-500" : "bg-emerald-500"}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
