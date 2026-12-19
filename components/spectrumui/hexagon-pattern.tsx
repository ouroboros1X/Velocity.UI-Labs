"use client";

import React, { useState } from "react";

export interface HexagonPatternProps {
  rows?: number;
  cols?: number;
  radius?: number;
  className?: string;
}

export function HexagonPattern({
  rows = 5,
  cols = 8,
  radius = 22,
  className = "",
}: HexagonPatternProps) {
  const [active, setActive] = useState<string | null>(null);
  const w = Math.sqrt(3) * radius;
  const h = 2 * radius;

  const pointsFor = (cx: number, cy: number) =>
    Array.from({ length: 6 })
      .map((_, i) => {
        const angle = (Math.PI / 3) * i - Math.PI / 6;
        return `${(cx + radius * Math.cos(angle)).toFixed(1)},${(cy + radius * Math.sin(angle)).toFixed(1)}`;
      })
      .join(" ");

  const hexes: { id: string; cx: number; cy: number }[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cx = c * w + (r % 2 ? w / 2 : 0) + radius + 4;
      const cy = r * (h * 0.75) + radius + 4;
      hexes.push({ id: `${r}-${c}`, cx, cy });
    }
  }

  const svgWidth = cols * w + w * 0.6 + 8;
  const svgHeight = rows * (h * 0.75) + radius + 8;

  return (
    <div className={`relative flex w-full items-center justify-center overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <svg width={svgWidth} height={svgHeight} className="max-w-full">
        {hexes.map((hex) => {
          const isOn = active === hex.id;
          return (
            <polygon
              key={hex.id}
              points={pointsFor(hex.cx, hex.cy)}
              onMouseEnter={() => setActive(hex.id)}
              onClick={() => setActive(hex.id)}
              className={`cursor-pointer transition-all duration-300 ${
                isOn
                  ? "fill-indigo-500/25 stroke-indigo-500"
                  : "fill-transparent stroke-zinc-300 hover:fill-indigo-500/10 dark:stroke-zinc-800"
              }`}
              strokeWidth={1.25}
            />
          );
        })}
      </svg>
      <div className="pointer-events-none absolute bottom-2.5 right-3 rounded-md bg-white/80 px-2 py-0.5 font-mono text-[10px] text-zinc-600 backdrop-blur dark:bg-zinc-900/80 dark:text-zinc-400">
        {active ? `Cell ${active}` : "Hover hex cell"}
      </div>
    </div>
  );
}
