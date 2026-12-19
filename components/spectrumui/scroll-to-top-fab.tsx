"use client";

import React, { useState } from "react";
import { ArrowUp } from "lucide-react";

export interface ScrollToTopFabProps {
  className?: string;
}

export function ScrollToTopFab({ className = "" }: ScrollToTopFabProps) {
  const [depth, setDepth] = useState(68);

  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <button
        type="button"
        onClick={() => setDepth(0)}
        className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-900 shadow-md transition hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:bg-zinc-900"
      >
        <ArrowUp className="h-3.5 w-3.5 text-indigo-500" />
        <span>{depth === 0 ? "At Top" : `Back to top (${depth}%)`}</span>
      </button>
      {depth === 0 && (
        <button
          type="button"
          onClick={() => setDepth(68)}
          className="text-[11px] text-zinc-500 hover:underline"
        >
          Scroll down
        </button>
      )}
    </div>
  );
}
