"use client";

import React, { useState } from "react";
import { Archive } from "lucide-react";

export type LogRetentionPolicyBlockVariant = "Tiers" | "Compact";

export interface LogRetentionPolicyBlockProps {
  variant?: LogRetentionPolicyBlockVariant;
  className?: string;
}

export function LogRetentionPolicyBlock({
  variant = "Tiers",
  className = "",
}: LogRetentionPolicyBlockProps) {
  const [hotDays, setHotDays] = useState(30);
  const [coldDays, setColdDays] = useState(365);

  const estMonthly = Math.round(hotDays * 1.8 + coldDays * 0.12);

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-4">
        <span className="inline-flex items-center gap-2 text-sm font-semibold">
          <Archive className="h-4 w-4 text-violet-500" />
          Log Retention Policy ({variant})
        </span>
        <span className="font-mono font-semibold text-violet-600 dark:text-violet-400">
          ~${estMonthly}/mo
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <div className="flex justify-between font-medium">
            <span>Hot Searchable Index</span>
            <span className="font-mono">{hotDays} days</span>
          </div>
          <input
            type="range"
            min={7}
            max={90}
            value={hotDays}
            onChange={(e) => setHotDays(Number(e.target.value))}
            className="mt-1.5 w-full accent-violet-500"
          />
        </label>

        <label className="block">
          <div className="flex justify-between font-medium">
            <span>Cold S3 Archive</span>
            <span className="font-mono">{coldDays} days</span>
          </div>
          <input
            type="range"
            min={30}
            max={730}
            step={30}
            value={coldDays}
            onChange={(e) => setColdDays(Number(e.target.value))}
            className="mt-1.5 w-full accent-violet-500"
          />
        </label>
      </div>
    </div>
  );
}
