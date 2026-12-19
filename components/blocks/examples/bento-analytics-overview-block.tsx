"use client";

import React, { useState } from "react";

const SERIES: Record<"7d" | "30d" | "90d", { kpis: { label: string; value: string; delta: string }[]; bars: number[] }> = {
  "7d": {
    kpis: [
      { label: "Active Sessions", value: "42.8k", delta: "+12.4%" },
      { label: "P95 Latency", value: "38ms", delta: "-4.1%" },
      { label: "Conversion", value: "4.62%", delta: "+0.8%" },
    ],
    bars: [42, 58, 51, 69, 74, 64, 88],
  },
  "30d": {
    kpis: [
      { label: "Active Sessions", value: "184.2k", delta: "+18.9%" },
      { label: "P95 Latency", value: "41ms", delta: "-2.3%" },
      { label: "Conversion", value: "4.35%", delta: "+0.5%" },
    ],
    bars: [35, 48, 62, 55, 79, 82, 91],
  },
  "90d": {
    kpis: [
      { label: "Active Sessions", value: "512.0k", delta: "+31.2%" },
      { label: "P95 Latency", value: "44ms", delta: "-7.0%" },
      { label: "Conversion", value: "4.18%", delta: "+1.1%" },
    ],
    bars: [28, 39, 49, 64, 71, 85, 96],
  },
};

export function BentoAnalyticsOverviewBlock({ variant = "Grid" }: { variant?: string }) {
  const [range, setRange] = useState<"7d" | "30d" | "90d">("7d");
  const data = SERIES[range];

  return (
    <div className="w-full space-y-4 rounded-2xl border border-zinc-200 bg-white p-5 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Analytics Overview ({variant})</h3>
          <p className="text-zinc-500">Live product telemetry and request volume</p>
        </div>
        <div className="inline-flex rounded-xl bg-zinc-100 p-1 dark:bg-zinc-900">
          {(["7d", "30d", "90d"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-medium ${
                range === r ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-800 dark:text-white" : "text-zinc-500"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {data.kpis.map((k) => (
          <div key={k.label} className="rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="text-[11px] text-zinc-500">{k.label}</div>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="text-lg font-bold text-zinc-900 dark:text-zinc-100">{k.value}</span>
              <span className="font-mono text-[11px] text-emerald-600 dark:text-emerald-400">{k.delta}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="flex h-24 items-end gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-4 pt-4 pb-2 dark:border-zinc-800 dark:bg-zinc-900">
        {data.bars.map((val, idx) => (
          <div key={idx} className="flex flex-1 flex-col items-center gap-1">
            <div
              className="w-full rounded-t-md bg-indigo-500 transition-all duration-300"
              style={{ height: `${val}%` }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Demo({ variant = "Grid" }: { variant?: string }) {
  return <BentoAnalyticsOverviewBlock variant={variant} />;
}

export default Demo;
