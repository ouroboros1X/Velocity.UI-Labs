"use client";

import React, { useState } from "react";
import { Zap } from "lucide-react";

export interface SpotlightHeroBadgeProps {
  label?: string;
  className?: string;
}

export function SpotlightHeroBadge({ label = "Warp Speed Build", className = "" }: SpotlightHeroBadgeProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      type="button"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative inline-flex items-center gap-2 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-white shadow-md ${className}`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-cyan-400/25 to-transparent transition-transform duration-500 ${
          hovered ? "translate-x-[220%]" : "-translate-x-full"
        }`}
      />
      <Zap className={`h-3.5 w-3.5 transition-colors ${hovered ? "text-cyan-400" : "text-zinc-400"}`} />
      <span>{label}</span>
    </button>
  );
}
