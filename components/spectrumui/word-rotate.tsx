"use client";

import React, { useEffect, useState } from "react";

export interface WordRotateProps {
  words?: string[];
  intervalMs?: number;
  className?: string;
}

const DEFAULT_WORDS = ["Build", "Ship", "Scale", "Verify"];

export function WordRotate({
  words = DEFAULT_WORDS,
  intervalMs = 1800,
  className = "",
}: WordRotateProps) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIdx((i) => (i + 1) % words.length), intervalMs);
    return () => clearInterval(id);
  }, [paused, words.length, intervalMs]);

  return (
    <div className={`inline-flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-5 py-4 text-sm shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <style>{`
        @keyframes velocityWordIn {
          0% { opacity: 0; transform: translateY(8px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      <span className="text-zinc-500">Velocity helps you</span>
      <span
        key={idx}
        className="min-w-[64px] font-bold text-indigo-600 dark:text-indigo-400"
        style={{ animation: "velocityWordIn 0.35s ease-out" }}
      >
        {words[idx]}
      </span>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        className="rounded-md border border-zinc-200 px-2 py-0.5 text-[10px] text-zinc-500 dark:border-zinc-800"
      >
        {paused ? "Play" : "Pause"}
      </button>
    </div>
  );
}
