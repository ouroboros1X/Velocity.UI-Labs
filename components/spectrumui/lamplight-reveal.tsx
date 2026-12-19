"use client";

import React, { useState } from "react";

export interface LamplightRevealProps {
  title?: string;
  description?: string;
  className?: string;
}

export function LamplightReveal({
  title = "Focused Illumination",
  description = "Conic overhead beam with adjustable intensity and crisp surface contrast.",
  className = "",
}: LamplightRevealProps) {
  const [intensity, setIntensity] = useState(75);
  const [lit, setLit] = useState(true);

  const alpha = lit ? (intensity / 100) * 0.45 : 0;

  return (
    <div className={`relative w-full max-w-sm overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 p-6 text-white shadow-lg ${className}`}>
      <div className="mx-auto mb-5 h-1 w-28 rounded-full bg-cyan-300/90 shadow-[0_0_20px_rgba(103,232,249,0.9)]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-48 transition-opacity duration-300"
        style={{
          background: `conic-gradient(from 180deg at 50% 0%, transparent 130deg, rgba(34,211,238,${alpha}) 180deg, transparent 230deg)`,
        }}
      />
      <div className="relative z-10 text-center">
        <h3 className="text-base font-semibold tracking-tight">{title}</h3>
        <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{description}</p>
      </div>
      <div className="relative z-10 mt-5 flex items-center gap-3 border-t border-zinc-800 pt-3 text-[11px]">
        <button
          type="button"
          onClick={() => setLit((v) => !v)}
          className={`rounded-lg px-2.5 py-1 font-medium ${
            lit ? "bg-cyan-400 text-zinc-950" : "bg-zinc-900 text-zinc-400"
          }`}
        >
          {lit ? "Lamp On" : "Lamp Off"}
        </button>
        <input
          type="range"
          min={20}
          max={100}
          value={intensity}
          onChange={(e) => setIntensity(Number(e.target.value))}
          aria-label="Lamp intensity"
          className="flex-1 accent-cyan-400"
        />
        <span className="w-8 text-right font-mono text-zinc-400">{intensity}%</span>
      </div>
    </div>
  );
}
