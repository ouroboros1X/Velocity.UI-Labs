"use client";

import React, { useState } from "react";

export interface SpotlightRevealCardProps {
  title?: string;
  description?: string;
  spotlightColor?: string;
  className?: string;
}

export function SpotlightRevealCard({
  title = "Pointer Spotlight",
  description = "Radial highlight tracks cursor coordinates across the dark surface.",
  spotlightColor = "rgba(99, 102, 241, 0.28)",
  className = "",
}: SpotlightRevealCardProps) {
  const [pos, setPos] = useState({ x: 120, y: 80, active: false });

  return (
    <div
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPos({ x: e.clientX - r.left, y: e.clientY - r.top, active: true });
      }}
      onPointerLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`relative w-full max-w-xs overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 p-5 text-white shadow-sm dark:border-zinc-800 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0.35,
          background: `radial-gradient(240px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 75%)`,
        }}
      />
      <div className="relative z-10">
        <h3 className="text-sm font-semibold">{title}</h3>
        <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{description}</p>
      </div>
    </div>
  );
}
