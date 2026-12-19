"use client";

import React, { useState } from "react";

export interface MagnetWrapperProps {
  label?: string;
  strength?: number;
  className?: string;
}

export function MagnetWrapper({
  label = "Magnetic Action",
  strength = 0.35,
  className = "",
}: MagnetWrapperProps) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [clicks, setClicks] = useState(0);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) * strength;
    const dy = (e.clientY - (r.top + r.height / 2)) * strength;
    setOffset({ x: dx, y: dy });
  };

  return (
    <div
      onPointerMove={handleMove}
      onPointerLeave={() => setOffset({ x: 0, y: 0 })}
      className={`inline-flex h-28 w-56 items-center justify-center rounded-2xl border border-dashed border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 ${className}`}
    >
      <button
        type="button"
        onClick={() => setClicks((c) => c + 1)}
        style={{ transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)` }}
        className="rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white shadow-md transition-transform duration-150 ease-out hover:bg-zinc-800 dark:bg-indigo-500 dark:hover:bg-indigo-400"
      >
        {label} {clicks > 0 ? `(${clicks})` : ""}
      </button>
    </div>
  );
}
