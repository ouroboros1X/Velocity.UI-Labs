"use client";

import React, { useState } from "react";

export interface SkeletonLayoutSwitcherProps {
  className?: string;
}

export function SkeletonLayoutSwitcher({ className = "" }: SkeletonLayoutSwitcherProps) {
  const [mode, setMode] = useState<"Card" | "Table" | "Profile">("Card");

  return (
    <div
      className={`w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-4 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3">
        <span className="font-semibold">Skeleton Preview</span>
        <div className="flex gap-1">
          {(["Card", "Table", "Profile"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`rounded px-2 py-0.5 text-[11px] font-medium ${
                mode === m
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950"
                  : "bg-zinc-100 text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {mode === "Card" && (
        <div className="space-y-2 animate-pulse">
          <div className="h-16 rounded-xl bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-3 w-2/3 rounded bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-3 w-1/2 rounded bg-zinc-200 dark:bg-zinc-800" />
        </div>
      )}
      {mode === "Table" && (
        <div className="space-y-2 animate-pulse">
          {[1, 2, 3].map((r) => (
            <div key={r} className="h-6 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
          ))}
        </div>
      )}
      {mode === "Profile" && (
        <div className="flex items-center gap-3 animate-pulse">
          <div className="h-11 w-11 rounded-full bg-zinc-200 dark:bg-zinc-800" />
          <div className="flex-1 space-y-2">
            <div className="h-3 w-1/2 rounded bg-zinc-200 dark:bg-zinc-800" />
            <div className="h-3 w-3/4 rounded bg-zinc-200 dark:bg-zinc-800" />
          </div>
        </div>
      )}
    </div>
  );
}
