"use client";

import React, { useState } from "react";

export interface RetroGridProps {
  title?: string;
  className?: string;
}

export function RetroGrid({ title = "Retro Horizon Grid", className = "" }: RetroGridProps) {
  const [angle, setAngle] = useState(65);

  return (
    <div className={`relative flex h-48 w-full max-w-sm flex-col items-center justify-center overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 p-5 text-white shadow-sm dark:border-zinc-800 ${className}`}>
      <style>{`
        @keyframes velocityRetroScroll {
          0% { transform: translateY(-50%); }
          100% { transform: translateY(0%); }
        }
      `}</style>
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-60" style={{ perspective: "220px" }}>
        <div
          className="absolute inset-0"
          style={{ transform: `rotateX(${angle}deg)` }}
        >
          <div
            className="h-[300%] w-[200%] -ml-[50%]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(99,102,241,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(99,102,241,0.45) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
              animation: "velocityRetroScroll 10s linear infinite",
            }}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-950" />
      </div>

      <div className="relative z-10 text-center">
        <div className="text-sm font-bold tracking-tight">{title}</div>
        <div className="mt-2 flex items-center gap-2 text-[10px] text-zinc-400">
          <span>Tilt {angle}°</span>
          <input
            type="range"
            min={45}
            max={78}
            value={angle}
            onChange={(e) => setAngle(Number(e.target.value))}
            aria-label="Grid perspective angle"
            className="w-24 accent-indigo-400"
          />
        </div>
      </div>
    </div>
  );
}
