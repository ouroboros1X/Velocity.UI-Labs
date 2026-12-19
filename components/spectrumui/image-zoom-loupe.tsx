"use client";

import React, { useState } from "react";
import { ZoomIn } from "lucide-react";

export interface ImageZoomLoupeProps {
  className?: string;
}

export function ImageZoomLoupe({ className = "" }: ImageZoomLoupeProps) {
  const [pos, setPos] = useState({ x: 50, y: 50, active: false });

  return (
    <div
      className={`w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-4 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-2.5">
        <span className="inline-flex items-center gap-1.5 font-semibold">
          <ZoomIn className="h-3.5 w-3.5 text-sky-500" />
          Interactive Lens Loupe
        </span>
        <span className="font-mono text-[10px] text-zinc-400">
          {Math.round(pos.x)}%, {Math.round(pos.y)}%
        </span>
      </div>

      <div
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setPos({
            x: ((e.clientX - r.left) / Math.max(1, r.width)) * 100,
            y: ((e.clientY - r.top) / Math.max(1, r.height)) * 100,
            active: true,
          });
        }}
        onPointerLeave={() => setPos((p) => ({ ...p, active: false }))}
        className="relative flex h-36 cursor-crosshair items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-slate-900 via-indigo-950 to-sky-900 text-white"
      >
        <div className="text-center">
          <div className="font-mono text-sm font-bold tracking-wider">VELOCITY-UI-SPEC</div>
          <div className="text-[10px] text-sky-200">Move pointer to inspect surface</div>
        </div>
        {pos.active && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/70 bg-white/10 backdrop-brightness-125"
            style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
          />
        )}
      </div>
    </div>
  );
}
