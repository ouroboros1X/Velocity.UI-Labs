"use client";

import React, { useMemo, useState } from "react";

export interface QrCodeCardProps {
  defaultValue?: string;
  size?: number;
  className?: string;
}

export function QrCodeCard({
  defaultValue = "https://velocity.ui/docs",
  size = 136,
  className = "",
}: QrCodeCardProps) {
  const [text, setText] = useState(defaultValue);
  const grid = 15;

  const cells = useMemo(() => {
    let seed = 2166136261;
    for (let i = 0; i < text.length; i++) {
      seed ^= text.charCodeAt(i);
      seed = Math.imul(seed, 16777619);
    }
    const isFinder = (r: number, c: number) =>
      (r < 5 && c < 5) || (r < 5 && c >= grid - 5) || (r >= grid - 5 && c < 5);

    const out: boolean[][] = [];
    for (let r = 0; r < grid; r++) {
      const row: boolean[] = [];
      for (let c = 0; c < grid; c++) {
        if (isFinder(r, c)) {
          const lr = r >= grid - 5 ? r - (grid - 5) : r;
          const lc = c >= grid - 5 ? c - (grid - 5) : c;
          row.push(lr === 0 || lr === 4 || lc === 0 || lc === 4 || (lr === 2 && lc === 2));
        } else {
          seed = Math.imul(seed ^ (r * 31 + c), 16777619);
          row.push((seed >>> 0) % 2 === 0);
        }
      }
      out.push(row);
    }
    return out;
  }, [text]);

  const cellSize = size / grid;

  return (
    <div className={`inline-flex flex-col items-center gap-3 rounded-2xl border border-zinc-200 bg-white p-4 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="rounded-xl border border-zinc-200 bg-white p-2.5 dark:border-zinc-800">
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`QR matrix for ${text}`}>
          {cells.map((row, r) =>
            row.map((on, c) =>
              on ? (
                <rect
                  key={`${r}-${c}`}
                  x={c * cellSize}
                  y={r * cellSize}
                  width={cellSize - 0.4}
                  height={cellSize - 0.4}
                  rx={1}
                  fill="#09090b"
                />
              ) : null,
            ),
          )}
        </svg>
      </div>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        aria-label="QR payload"
        className="w-48 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 font-mono text-[11px] text-zinc-900 outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
      />
    </div>
  );
}
