"use client";

import React, { useId, useState } from "react";

export interface DotPatternSurfaceProps {
  title?: string;
  className?: string;
}

export function DotPatternSurface({
  title = "Radial Dot Matrix",
  className = "",
}: DotPatternSurfaceProps) {
  const patternId = useId().replace(/:/g, "");
  const [glow, setGlow] = useState(true);

  return (
    <div className={`relative flex h-44 w-full max-w-sm flex-col items-center justify-center overflow-hidden rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <pattern id={patternId} width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.2" className={glow ? "fill-indigo-500/45" : "fill-zinc-400/35"} />
          </pattern>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill={`url(#${patternId})`}
          style={{ maskImage: "radial-gradient(circle at center, black 45%, transparent 90%)" }}
        />
      </svg>

      <div className="relative z-10 text-center">
        <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{title}</div>
        <button
          type="button"
          onClick={() => setGlow((g) => !g)}
          className="mt-2.5 rounded-lg border border-zinc-200 bg-white/90 px-3 py-1 text-[11px] font-medium text-zinc-700 backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-300"
        >
          Tint: {glow ? "Indigo" : "Neutral"}
        </button>
      </div>
    </div>
  );
}
