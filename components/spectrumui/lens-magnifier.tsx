"use client";

import React, { useState } from "react";

export interface LensMagnifierProps {
  zoom?: number;
  className?: string;
}

export function LensMagnifier({ zoom = 1.65, className = "" }: LensMagnifierProps) {
  const [pos, setPos] = useState<{ x: number; y: number; active: boolean }>({ x: 140, y: 80, active: false });

  const renderSurface = () => (
    <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-zinc-900 via-indigo-950 to-zinc-950 p-5 text-white">
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-indigo-500/20 px-2.5 py-0.5 font-mono text-[10px] text-indigo-300">
          {zoom}x Optical Lens
        </span>
        <span className="font-mono text-[10px] text-zinc-400">SVG + CSS Clip</span>
      </div>
      <div>
        <div className="text-sm font-semibold">Inspect High-Density UI</div>
        <p className="mt-1 text-[11px] text-zinc-400">Hover anywhere on the card to magnify micro-typography and grid lines.</p>
      </div>
    </div>
  );

  return (
    <div
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPos({ x: e.clientX - r.left, y: e.clientY - r.top, active: true });
      }}
      onPointerLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`relative h-44 w-72 cursor-zoom-in overflow-hidden rounded-2xl border border-zinc-200 shadow-md dark:border-zinc-800 ${className}`}
    >
      {renderSurface()}
      {pos.active && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            clipPath: `circle(54px at ${pos.x}px ${pos.y}px)`,
            transform: `scale(${zoom})`,
            transformOrigin: `${pos.x}px ${pos.y}px`,
          }}
        >
          {renderSurface()}
        </div>
      )}
      {pos.active && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-[108px] w-[108px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/50 shadow-lg"
          style={{ left: pos.x, top: pos.y }}
        />
      )}
    </div>
  );
}
