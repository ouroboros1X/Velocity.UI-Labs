"use client";

import React, { useState } from "react";

export interface StatusRibbonBadgeProps {
  ribbonText?: string;
  title?: string;
  className?: string;
}

export function StatusRibbonBadge({
  ribbonText = "Recommended",
  title = "Velocity Pro Registry",
  className = "",
}: StatusRibbonBadgeProps) {
  const [live, setLive] = useState(true);

  return (
    <div className={`relative w-full max-w-xs rounded-2xl border border-zinc-200 bg-white p-5 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="absolute -right-1.5 top-3 rounded-l-md bg-indigo-600 px-2.5 py-1 text-[10px] font-semibold text-white shadow-sm">
        {ribbonText}
      </div>

      <div className="flex items-center gap-2">
        <span className="relative flex h-2.5 w-2.5">
          {live && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />}
          <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${live ? "bg-emerald-500" : "bg-zinc-400"}`} />
        </span>
        <span className="font-semibold text-zinc-900 dark:text-zinc-100">{title}</span>
      </div>

      <p className="mt-2 text-zinc-500 dark:text-zinc-400">
        {live ? "Live edge synchronization active." : "Synchronization paused."}
      </p>

      <button
        type="button"
        onClick={() => setLive((l) => !l)}
        className="mt-3 rounded-lg border border-zinc-200 px-2.5 py-1 text-[11px] font-medium text-zinc-700 dark:border-zinc-800 dark:text-zinc-300"
      >
        {live ? "Pause sync" : "Resume sync"}
      </button>
    </div>
  );
}
