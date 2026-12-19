"use client";

import React, { useEffect, useState } from "react";

export interface TypingAnimationTextProps {
  text?: string;
  speedMs?: number;
  className?: string;
}

export function TypingAnimationText({
  text = "npx velocity-ui add alpha-slider",
  speedMs = 55,
  className = "",
}: TypingAnimationTextProps) {
  const [len, setLen] = useState(0);
  const [run, setRun] = useState(0);

  useEffect(() => {
    setLen(0);
    const id = setInterval(() => {
      setLen((n) => {
        if (n >= text.length) {
          clearInterval(id);
          return n;
        }
        return n + 1;
      });
    }, speedMs);
    return () => clearInterval(id);
  }, [text, speedMs, run]);

  return (
    <div className={`inline-flex items-center gap-3 rounded-2xl border border-zinc-200 bg-zinc-950 px-4 py-3 text-xs text-white shadow-sm dark:border-zinc-800 ${className}`}>
      <code className="font-mono text-emerald-400">
        {text.slice(0, len)}
        <span className="ml-0.5 inline-block h-3.5 w-1.5 animate-pulse bg-emerald-400 align-middle" />
      </code>
      <button
        type="button"
        onClick={() => setRun((r) => r + 1)}
        className="rounded border border-zinc-800 px-2 py-0.5 text-[10px] text-zinc-400 hover:text-white"
      >
        Replay
      </button>
    </div>
  );
}
