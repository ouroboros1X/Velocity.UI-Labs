"use client";

import React, { useMemo, useState } from "react";

export interface PixelGridAvatarProps {
  className?: string;
}

export function PixelGridAvatar({ className = "" }: PixelGridAvatarProps) {
  const [seed, setSeed] = useState("velocity");

  const grid = useMemo(() => {
    let hash = 2166136261;
    for (let i = 0; i < seed.length; i++) {
      hash ^= seed.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    const hue = Math.abs(hash) % 360;
    const cells: boolean[] = [];
    for (let r = 0; r < 5; r++) {
      const rowBits = [0, 1, 2].map((c) => Boolean(((hash >>> (r * 3 + c)) & 1) === 1));
      cells.push(rowBits[0], rowBits[1], rowBits[2], rowBits[1], rowBits[0]);
    }
    return { cells, color: `hsl(${hue}, 72%, 52%)` };
  }, [seed]);

  return (
    <div
      className={`flex w-full max-w-xs items-center gap-3 rounded-2xl border border-zinc-200 bg-white p-3.5 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="grid h-12 w-12 shrink-0 grid-cols-5 gap-0.5 rounded-xl bg-zinc-100 p-1.5 dark:bg-zinc-900">
        {grid.cells.map((on, idx) => (
          <div
            key={idx}
            className="rounded-[2px]"
            style={{ backgroundColor: on ? grid.color : "transparent" }}
          />
        ))}
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-[11px] font-medium text-zinc-500">Identicon Seed</div>
        <input
          type="text"
          value={seed}
          onChange={(e) => setSeed(e.target.value)}
          className="mt-1 h-7 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-2 font-mono text-xs outline-none dark:border-zinc-800 dark:bg-zinc-900"
        />
      </div>
    </div>
  );
}
