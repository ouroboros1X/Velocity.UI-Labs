"use client";

import React, { useState } from "react";

export interface KbdShortcutHintProps {
  className?: string;
}

export function KbdShortcutHint({ className = "" }: KbdShortcutHintProps) {
  const [mac, setMac] = useState(true);

  return (
    <div
      className={`inline-flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-3.5 py-2 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <span className="text-zinc-500">Quick Action</span>
      <span className="flex items-center gap-1">
        <kbd className="rounded border border-zinc-300 bg-zinc-50 px-1.5 py-0.5 font-mono text-[11px] font-semibold dark:border-zinc-700 dark:bg-zinc-900">
          {mac ? "⌘" : "Ctrl"}
        </kbd>
        <kbd className="rounded border border-zinc-300 bg-zinc-50 px-1.5 py-0.5 font-mono text-[11px] font-semibold dark:border-zinc-700 dark:bg-zinc-900">
          Enter
        </kbd>
      </span>
      <button
        type="button"
        onClick={() => setMac((m) => !m)}
        className="text-[11px] font-medium text-indigo-600 hover:underline dark:text-indigo-400"
      >
        {mac ? "macOS" : "Windows"}
      </button>
    </div>
  );
}
