"use client";

import React, { useState } from "react";
import { BarChart3 } from "lucide-react";

export type ConversionCohortBarsBlockVariant = "Channels" | "Compact";

export interface ConversionCohortBarsBlockProps {
  variant?: ConversionCohortBarsBlockVariant;
  className?: string;
}

const CHANNELS = [
  { name: "Docs & Guides", rate: 8.4 },
  { name: "Referral Links", rate: 6.9 },
  { name: "Organic Search", rate: 4.5 },
];

export function ConversionCohortBarsBlock({
  variant = "Channels",
  className = "",
}: ConversionCohortBarsBlockProps) {
  const [selected, setSelected] = useState(CHANNELS[0].name);

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center gap-2 pb-4 text-sm font-semibold">
        <BarChart3 className="h-4 w-4 text-emerald-500" />
        <span>Trial-to-Paid by Channel ({variant})</span>
      </div>

      <div className="space-y-3">
        {CHANNELS.map((c) => (
          <button
            key={c.name}
            type="button"
            onClick={() => setSelected(c.name)}
            className={`block w-full rounded-xl border p-2.5 text-left transition ${
              selected === c.name
                ? "border-emerald-500 bg-emerald-500/10"
                : "border-zinc-200 dark:border-zinc-800"
            }`}
          >
            <div className="flex justify-between">
              <span className="font-semibold">{c.name}</span>
              <span className="font-mono font-semibold">{c.rate}%</span>
            </div>
            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
              <div className="h-full rounded-full bg-emerald-500" style={{ width: `${c.rate * 10}%` }} />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
