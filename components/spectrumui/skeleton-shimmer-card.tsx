"use client";

import React, { useState } from "react";

export interface SkeletonShimmerCardProps {
  className?: string;
}

export function SkeletonShimmerCard({ className = "" }: SkeletonShimmerCardProps) {
  const [loading, setLoading] = useState(true);

  return (
    <div className={`w-full max-w-xs space-y-3 rounded-2xl border border-zinc-200 bg-white p-4 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="flex items-center justify-between">
        <span className="font-semibold text-zinc-500">{loading ? "Loading state" : "Loaded state"}</span>
        <button
          type="button"
          onClick={() => setLoading((l) => !l)}
          className="rounded-md border border-zinc-200 px-2 py-0.5 text-[10px] font-medium dark:border-zinc-800"
        >
          {loading ? "Show data" : "Show skeleton"}
        </button>
      </div>

      {loading ? (
        <div className="space-y-2.5 animate-pulse">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-zinc-200 dark:bg-zinc-800" />
            <div className="flex-1 space-y-1.5">
              <div className="h-3 w-2/3 rounded bg-zinc-200 dark:bg-zinc-800" />
              <div className="h-2.5 w-1/2 rounded bg-zinc-200 dark:bg-zinc-800" />
            </div>
          </div>
          <div className="h-12 w-full rounded-xl bg-zinc-200 dark:bg-zinc-800" />
        </div>
      ) : (
        <div className="space-y-2.5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600 font-semibold text-white">
              VL
            </div>
            <div>
              <div className="font-semibold text-zinc-900 dark:text-zinc-100">Velocity Registry</div>
              <div className="text-[11px] text-zinc-500">Synced · 0 warnings</div>
            </div>
          </div>
          <div className="rounded-xl bg-zinc-50 p-3 text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400">
            All components and blocks passed schema verification.
          </div>
        </div>
      )}
    </div>
  );
}
