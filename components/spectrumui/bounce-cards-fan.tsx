"use client";

import React, { useState } from "react";

export interface BounceCardsFanProps {
  className?: string;
}

const DECK = [
  { title: "Primitives", bg: "bg-indigo-600", base: "-rotate-6 -translate-x-10", spread: "-rotate-12 -translate-x-20" },
  { title: "Blocks", bg: "bg-emerald-600", base: "rotate-0 translate-y-0", spread: "-translate-y-3" },
  { title: "MCP Sync", bg: "bg-amber-600", base: "rotate-6 translate-x-10", spread: "rotate-12 translate-x-20" },
];

export function BounceCardsFan({ className = "" }: BounceCardsFanProps) {
  const [hover, setHover] = useState(false);

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={`relative flex h-44 w-72 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}
    >
      {DECK.map((card) => (
        <div
          key={card.title}
          className={`absolute flex h-28 w-24 items-end rounded-2xl border border-white/20 p-3 text-xs font-semibold text-white shadow-lg transition-transform duration-300 ease-out ${card.bg} ${
            hover ? card.spread : card.base
          }`}
        >
          {card.title}
        </div>
      ))}
    </div>
  );
}
