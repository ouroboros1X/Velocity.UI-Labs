"use client";

import React, { useState } from "react";
import { Bell } from "lucide-react";

export interface AvatarBadgeIndicatorProps {
  initialCount?: number;
  overflowCount?: number;
  className?: string;
}

export function AvatarBadgeIndicator({
  initialCount = 98,
  overflowCount = 99,
  className = "",
}: AvatarBadgeIndicatorProps) {
  const [count, setCount] = useState(initialCount);
  const [dotOnly, setDotOnly] = useState(false);
  const shown = count > overflowCount ? `${overflowCount}+` : String(count);

  return (
    <div className={`inline-flex items-center gap-4 rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-100 text-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
        <Bell className="h-4 w-4" />
        {count > 0 && (
          <span
            className={`absolute -top-1.5 -right-1.5 flex items-center justify-center rounded-full bg-rose-500 font-mono text-[10px] font-bold text-white ring-2 ring-white dark:ring-zinc-950 ${
              dotOnly ? "h-2.5 w-2.5" : "min-w-[18px] px-1 py-0.5"
            }`}
          >
            {!dotOnly && shown}
          </span>
        )}
      </div>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => setCount((c) => c + 1)}
          className="rounded-lg border border-zinc-200 px-2 py-1 font-mono dark:border-zinc-800"
        >
          +1
        </button>
        <button
          type="button"
          onClick={() => setCount((c) => Math.max(0, c - 1))}
          className="rounded-lg border border-zinc-200 px-2 py-1 font-mono dark:border-zinc-800"
        >
          -1
        </button>
        <button
          type="button"
          onClick={() => setDotOnly((d) => !d)}
          className="rounded-lg border border-zinc-200 px-2 py-1 text-[11px] dark:border-zinc-800"
        >
          {dotOnly ? "Count" : "Dot"}
        </button>
      </div>
    </div>
  );
}
