"use client";

import React, { useEffect, useState } from "react";

export interface WordBlurRevealProps {
  words?: string;
  className?: string;
}

export function WordBlurReveal({
  words = "Original React primitives crafted for speed, accessibility, and clean design.",
  className = "",
}: WordBlurRevealProps) {
  const tokens = words.split(" ");
  const [shownCount, setShownCount] = useState(0);
  const [run, setRun] = useState(0);

  useEffect(() => {
    setShownCount(0);
    const id = setInterval(() => {
      setShownCount((c) => {
        if (c >= tokens.length) {
          clearInterval(id);
          return c;
        }
        return c + 1;
      });
    }, 110);
    return () => clearInterval(id);
  }, [tokens.length, run]);

  return (
    <div className={`w-full max-w-md space-y-3 rounded-2xl border border-zinc-200 bg-white p-5 text-sm shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <p className="leading-relaxed font-medium text-zinc-900 dark:text-zinc-100">
        {tokens.map((w, idx) => (
          <span
            key={idx}
            className={`inline-block transition-all duration-300 ${
              idx < shownCount ? "opacity-100 blur-0" : "opacity-15 blur-[3px]"
            }`}
          >
            {w}&nbsp;
          </span>
        ))}
      </p>
      <button
        type="button"
        onClick={() => setRun((r) => r + 1)}
        className="rounded-lg border border-zinc-200 px-2.5 py-1 text-[11px] font-medium text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900"
      >
        Replay
      </button>
    </div>
  );
}
