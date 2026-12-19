"use client";

import React, { useState } from "react";

export interface SkeletonCardGridProps {
  className?: string;
}

export function SkeletonCardGrid({ className = "" }: SkeletonCardGridProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className={`w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-4 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3">
        <span className="font-semibold">Async Content Hydration</span>
        <button
          type="button"
          onClick={() => setLoaded((l) => !l)}
          className="rounded-lg bg-zinc-900 px-2.5 py-1 text-[11px] font-medium text-white dark:bg-zinc-100 dark:text-zinc-950"
        >
          {loaded ? "Show Skeleton" : "Simulate Loaded"}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {["Edge Metrics", "Registry Sync"].map((title) =>
          loaded ? (
            <div key={title} className="rounded-xl border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="font-semibold">{title}</div>
              <div className="mt-1 text-[11px] text-emerald-600 dark:text-emerald-400">Healthy · 99.98%</div>
            </div>
          ) : (
            <div key={title} className="space-y-2 rounded-xl border border-zinc-200 p-3 animate-pulse dark:border-zinc-800">
              <div className="h-3 w-2/3 rounded bg-zinc-200 dark:bg-zinc-800" />
              <div className="h-3 w-1/2 rounded bg-zinc-200 dark:bg-zinc-800" />
            </div>
          )
        )}
      </div>
    </div>
  );
}
