"use client";

import React, { useState } from "react";

export interface BlurTextEntranceProps {
  text?: string;
  className?: string;
}

export function BlurTextEntrance({
  text = "Motion clarity with accessible focus.",
  className = "",
}: BlurTextEntranceProps) {
  const [run, setRun] = useState(0);
  const words = text.split(" ");

  return (
    <div className={`w-full max-w-md space-y-3 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <style>{`
        @keyframes velocityBlurReveal {
          0% { opacity: 0; filter: blur(10px); transform: translateY(-10px); }
          100% { opacity: 1; filter: blur(0px); transform: translateY(0); }
        }
      `}</style>
      <div key={run} className="flex flex-wrap gap-x-1.5 text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
        {words.map((w, idx) => (
          <span
            key={idx}
            style={{
              opacity: 0,
              animation: "velocityBlurReveal 0.55s ease-out forwards",
              animationDelay: `${idx * 75}ms`,
            }}
          >
            {w}
          </span>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setRun((r) => r + 1)}
        className="rounded-lg border border-zinc-200 px-2.5 py-1 text-[11px] font-medium text-zinc-600 dark:border-zinc-800 dark:text-zinc-400"
      >
        Replay blur
      </button>
    </div>
  );
}
