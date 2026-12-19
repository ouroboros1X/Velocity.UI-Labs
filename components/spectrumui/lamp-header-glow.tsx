"use client";

import React, { useState } from "react";

export interface LampHeaderGlowProps {
  title?: string;
  className?: string;
}

export function LampHeaderGlow({
  title = "Velocity Design System",
  className = "",
}: LampHeaderGlowProps) {
  const [hue, setHue] = useState<"cyan" | "indigo">("cyan");
  const color = hue === "cyan" ? "rgba(34,211,238,0.35)" : "rgba(129,140,248,0.35)";
  const bar = hue === "cyan" ? "bg-cyan-400" : "bg-indigo-400";

  return (
    <div className={`relative w-full max-w-sm overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 px-6 py-8 text-center text-white shadow-md ${className}`}>
      <div className={`mx-auto h-0.5 w-32 rounded-full ${bar} shadow-[0_0_18px_currentColor]`} />
      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto h-20 w-56 -translate-y-2 rounded-full blur-2xl"
        style={{ background: color }}
      />
      <h3 className="-mt-10 text-base font-bold tracking-tight">{title}</h3>
      <button
        type="button"
        onClick={() => setHue((h) => (h === "cyan" ? "indigo" : "cyan"))}
        className="mt-3 rounded-lg border border-zinc-800 px-2.5 py-1 text-[11px] text-zinc-300 hover:bg-zinc-900"
      >
        Switch glow ({hue})
      </button>
    </div>
  );
}
