"use client";

import React, { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";

export interface TypingEffectHeadlineProps {
  className?: string;
}

const PHRASE = "Ship original React components at velocity.";

export function TypingEffectHeadline({ className = "" }: TypingEffectHeadlineProps) {
  const [len, setLen] = useState(14);

  useEffect(() => {
    if (len >= PHRASE.length) return;
    const id = setTimeout(() => setLen((l) => l + 1), 45);
    return () => clearTimeout(id);
  }, [len]);

  return (
    <div
      className={`flex w-full max-w-md items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="font-mono text-xs font-semibold">
        {PHRASE.slice(0, len)}
        <span className="ml-0.5 inline-block h-3.5 w-1.5 animate-pulse bg-indigo-500 align-middle" />
      </div>
      <button
        type="button"
        onClick={() => setLen(0)}
        aria-label="Replay typing"
        className="shrink-0 rounded-lg border border-zinc-200 p-1.5 text-zinc-500 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
      >
        <RotateCcw className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
