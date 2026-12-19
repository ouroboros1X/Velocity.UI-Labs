"use client";

import React, { useState } from "react";

export interface TextHighlighterMarkerProps {
  className?: string;
}

export function TextHighlighterMarker({ className = "" }: TextHighlighterMarkerProps) {
  const [marked, setMarked] = useState(true);

  return (
    <div className={`inline-flex flex-col items-start gap-3 rounded-2xl border border-zinc-200 bg-white px-5 py-4 text-sm shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <p className="font-medium text-zinc-900 dark:text-zinc-100">
        Ship{" "}
        <span className="relative inline-block px-1">
          <span
            aria-hidden="true"
            className={`absolute inset-y-0.5 left-0 rounded bg-amber-300/60 transition-all duration-500 dark:bg-amber-400/35 ${
              marked ? "w-full" : "w-0"
            }`}
          />
          <span className="relative font-semibold">zero-boilerplate UI</span>
        </span>{" "}
        in minutes.
      </p>
      <button
        type="button"
        onClick={() => setMarked((m) => !m)}
        className="rounded-lg border border-zinc-200 px-2.5 py-1 text-[11px] text-zinc-600 dark:border-zinc-800 dark:text-zinc-400"
      >
        {marked ? "Clear highlight" : "Highlight phrase"}
      </button>
    </div>
  );
}
