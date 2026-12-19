"use client";

import React, { useState } from "react";
import { AlertTriangle, ArrowUpRight } from "lucide-react";

export type UsageQuotaUpgradeBlockVariant = "Warning" | "Compact";

export interface UsageQuotaUpgradeBlockProps {
  variant?: UsageQuotaUpgradeBlockVariant;
  className?: string;
}

export function UsageQuotaUpgradeBlock({
  variant = "Warning",
  className = "",
}: UsageQuotaUpgradeBlockProps) {
  const [extraGb, setExtraGb] = useState(250);
  const [upgraded, setUpgraded] = useState(false);

  return (
    <div
      className={`w-full rounded-2xl border border-amber-500/40 bg-amber-500/5 p-5 text-zinc-900 dark:text-zinc-100 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <AlertTriangle className="h-5 w-5 text-amber-500" />
          <div>
            <h3 className="text-sm font-semibold">Bandwidth Quota at 92% ({variant})</h3>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              920 GB of 1,000 GB used this billing cycle.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setUpgraded(true)}
          className="inline-flex items-center gap-1 rounded-lg bg-amber-500 px-3.5 py-2 text-xs font-semibold text-zinc-950 hover:bg-amber-400"
        >
          {upgraded ? "Add-on Activated" : `Add +${extraGb} GB ($${Math.round(extraGb * 0.08)}/mo)`}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>

      <input
        type="range"
        min={100}
        max={1000}
        step={50}
        value={extraGb}
        onChange={(e) => {
          setExtraGb(Number(e.target.value));
          setUpgraded(false);
        }}
        className="mt-4 w-full accent-amber-500"
      />
    </div>
  );
}
