"use client";

import React, { useState } from "react";

export interface ShortcutKeycapPairProps {
  className?: string;
}

export function ShortcutKeycapPair({ className = "" }: ShortcutKeycapPairProps) {
  const [pressed, setPressed] = useState(false);

  return (
    <button
      type="button"
      onClick={() => {
        setPressed(true);
        setTimeout(() => setPressed(false), 300);
      }}
      className={`inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 shadow-sm transition active:scale-95 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <span className="text-zinc-500 dark:text-zinc-400">
        {pressed ? "Command Triggered!" : "Open Palette"}
      </span>
      <span className="flex items-center gap-0.5">
        <kbd className="rounded border border-zinc-300 bg-zinc-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold dark:border-zinc-700 dark:bg-zinc-900">
          ⌘
        </kbd>
        <kbd className="rounded border border-zinc-300 bg-zinc-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold dark:border-zinc-700 dark:bg-zinc-900">
          K
        </kbd>
      </span>
    </button>
  );
}
