"use client";

import React, { useState } from "react";

export interface CardSpotlightGridProps {
  title?: string;
  description?: string;
  className?: string;
}

export function CardSpotlightGrid({
  title = "Spotlight Dot Reveal",
  description = "Move pointer across surface to illuminate the subtle dot matrix underneath.",
  className = "",
}: CardSpotlightGridProps) {
  const [pos, setPos] = useState({ x: 120, y: 80, active: false });

  return (
    <div
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPos({ x: e.clientX - r.left, y: e.clientY - r.top, active: true });
      }}
      onPointerLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`relative w-full max-w-xs overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 p-5 text-xs text-white shadow-md ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0.2,
          backgroundImage: "radial-gradient(rgba(129,140,248,0.65) 1px, transparent 1px)",
          backgroundSize: "14px 14px",
          maskImage: `radial-gradient(150px circle at ${pos.x}px ${pos.y}px, black, transparent)`,
        }}
      />
      <div className="relative z-10">
        <h3 className="text-sm font-semibold">{title}</h3>
        <p className="mt-1.5 leading-relaxed text-zinc-400">{description}</p>
      </div>
    </div>
  );
}
