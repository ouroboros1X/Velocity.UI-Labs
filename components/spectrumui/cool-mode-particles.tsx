"use client";

import React, { useState } from "react";

interface Spark {
  id: number;
  dx: number;
  dy: number;
  color: string;
}

export interface CoolModeParticlesProps {
  label?: string;
  className?: string;
}

export function CoolModeParticles({ label = "Click for Sparks", className = "" }: CoolModeParticlesProps) {
  const [sparks, setSparks] = useState<Spark[]>([]);

  const burst = () => {
    const palette = ["#6366f1", "#06b6d4", "#10b981", "#f59e0b", "#ec4899"];
    const next = Array.from({ length: 12 }).map((_, i) => {
      const angle = (i / 12) * Math.PI * 2;
      const dist = 28 + (i % 3) * 14;
      return {
        id: Date.now() + i,
        dx: Math.round(Math.cos(angle) * dist),
        dy: Math.round(Math.sin(angle) * dist),
        color: palette[i % palette.length],
      };
    });
    setSparks(next);
    setTimeout(() => setSparks([]), 550);
  };

  return (
    <div className={`relative inline-flex h-28 w-56 items-center justify-center rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      {sparks.map((s) => (
        <span
          key={s.id}
          aria-hidden="true"
          className="pointer-events-none absolute h-2 w-2 rounded-full transition-all duration-500 ease-out"
          style={{
            backgroundColor: s.color,
            transform: `translate(${s.dx}px, ${s.dy}px) scale(0.4)`,
            opacity: 0.9,
          }}
        />
      ))}
      <button
        type="button"
        onClick={burst}
        className="relative z-10 rounded-xl bg-zinc-950 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800 active:scale-95 dark:bg-indigo-500"
      >
        {label}
      </button>
    </div>
  );
}
