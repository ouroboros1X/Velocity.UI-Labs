"use client";

import React, { useState } from "react";
import { Gauge } from "lucide-react";

export interface RateLimitHeaderCardProps {
  className?: string;
}

export function RateLimitHeaderCard({ className = "" }: RateLimitHeaderCardProps) {
  const [remaining, setRemaining] = useState(42);
  const limit = 60;

  return (
    <div
      className={`w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-4 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3">
        <div className="flex items-center gap-2 font-semibold">
          <Gauge className="h-4 w-4 text-amber-500" />
          <span>X-RateLimit Headers</span>
        </div>
        <button
          type="button"
          onClick={() => setRemaining((r) => (r > 5 ? r - 5 : 60))}
          className="rounded-lg bg-zinc-100 px-2 py-1 text-[11px] font-medium hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800"
        >
          Simulate Burst (-5)
        </button>
      </div>

      <div className="space-y-1.5 rounded-xl bg-zinc-950 p-3 font-mono text-[11px] text-zinc-300">
        <div>X-RateLimit-Limit: {limit}</div>
        <div>
          X-RateLimit-Remaining:{" "}
          <span className={remaining < 15 ? "text-rose-400" : "text-emerald-400"}>{remaining}</span>
        </div>
        <div>X-RateLimit-Reset: 38s</div>
      </div>
    </div>
  );
}
