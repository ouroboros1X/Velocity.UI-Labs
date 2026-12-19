"use client";

import React, { useState } from "react";
import { Lock, RotateCw } from "lucide-react";

export interface SafariBrowserFrameProps {
  url?: string;
  children?: React.ReactNode;
  className?: string;
}

export function SafariBrowserFrame({
  url = "https://velocity.ui/components",
  children,
  className = "",
}: SafariBrowserFrameProps) {
  const [reloads, setReloads] = useState(0);

  return (
    <div className={`w-full max-w-md overflow-hidden rounded-2xl border border-zinc-200 bg-white text-xs shadow-md dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-50 px-3.5 py-2.5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </div>
        <div className="flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1 font-mono text-[10px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
          <Lock className="h-2.5 w-2.5 text-emerald-500" />
          <span>{url}</span>
        </div>
        <button
          type="button"
          aria-label="Reload preview"
          onClick={() => setReloads((r) => r + 1)}
          className="rounded p-1 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
        >
          <RotateCw className="h-3 w-3" />
        </button>
      </div>
      <div key={reloads} className="p-5 text-center">
        {children ?? (
          <div>
            <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Browser Viewport Ready</div>
            <p className="mt-1 text-zinc-500">Clean macOS Safari chrome wrapper for product previews.</p>
          </div>
        )}
      </div>
    </div>
  );
}
