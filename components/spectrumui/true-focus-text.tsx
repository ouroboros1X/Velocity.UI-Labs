"use client";

import React, { useEffect, useState } from "react";

export interface TrueFocusTextProps {
  words?: string[];
  className?: string;
}

const DEFAULT_WORDS = ["Design", "Build", "Verify", "Ship"];

export function TrueFocusText({ words = DEFAULT_WORDS, className = "" }: TrueFocusTextProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [manual, setManual] = useState(false);

  useEffect(() => {
    if (manual) return;
    const id = setInterval(() => setActiveIdx((i) => (i + 1) % words.length), 1500);
    return () => clearInterval(id);
  }, [manual, words.length]);

  return (
    <div
      onMouseEnter={() => setManual(true)}
      onMouseLeave={() => setManual(false)}
      className={`inline-flex flex-wrap items-center gap-3 rounded-2xl border border-zinc-200 bg-zinc-950 px-5 py-4 shadow-sm dark:border-zinc-800 ${className}`}
    >
      {words.map((word, idx) => {
        const focused = idx === activeIdx;
        return (
          <button
            key={word}
            type="button"
            onMouseEnter={() => setActiveIdx(idx)}
            onClick={() => setActiveIdx(idx)}
            className={`relative px-2 py-1 text-xl font-black tracking-tight transition-all duration-300 focus:outline-none ${
              focused ? "text-white blur-0" : "text-zinc-500 blur-[1.5px]"
            }`}
          >
            {word}
            {focused && (
              <span aria-hidden="true" className="pointer-events-none absolute inset-0">
                <i className="absolute top-0 left-0 h-2 w-2 border-t-2 border-l-2 border-emerald-400" />
                <i className="absolute top-0 right-0 h-2 w-2 border-t-2 border-r-2 border-emerald-400" />
                <i className="absolute bottom-0 left-0 h-2 w-2 border-b-2 border-l-2 border-emerald-400" />
                <i className="absolute right-0 bottom-0 h-2 w-2 border-r-2 border-b-2 border-emerald-400" />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
