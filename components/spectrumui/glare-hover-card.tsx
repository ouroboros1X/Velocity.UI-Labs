"use client";

import React, { useState } from "react";

export interface GlareHoverCardProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

export function GlareHoverCard({
  title = "Specular Glare",
  subtitle = "Diagonal light sweep across surface on pointer entry.",
  className = "",
}: GlareHoverCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative h-40 w-72 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 p-5 text-white shadow-md dark:border-zinc-800 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-transform duration-700 ease-out"
        style={{
          background:
            "linear-gradient(115deg, transparent 35%, rgba(255,255,255,0.22) 50%, transparent 65%)",
          transform: hovered ? "translateX(120%)" : "translateX(-120%)",
        }}
      />
      <div className="relative z-10 flex h-full flex-col justify-between">
        <span className="w-fit rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[10px] font-medium">
          Glare Surface
        </span>
        <div>
          <h3 className="text-sm font-semibold">{title}</h3>
          <p className="mt-1 text-xs text-zinc-400">{subtitle}</p>
        </div>
      </div>
    </div>
  );
}
