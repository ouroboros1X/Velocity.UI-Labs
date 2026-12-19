"use client";

import React, { useState } from "react";

export type ParticleAgentState = "idle" | "listening" | "thinking" | "speaking";

export interface ParticleAgentProps {
  initialState?: ParticleAgentState;
  className?: string;
}

const STATES: ParticleAgentState[] = ["idle", "listening", "thinking", "speaking"];

export function ParticleAgent({ initialState = "listening", className = "" }: ParticleAgentProps) {
  const [state, setState] = useState<ParticleAgentState>(initialState);

  const ringColor =
    state === "listening"
      ? "#10b981"
      : state === "thinking"
        ? "#f59e0b"
        : state === "speaking"
          ? "#6366f1"
          : "#71717a";

  const speed = state === "thinking" ? "2.2s" : state === "speaking" ? "1.6s" : state === "listening" ? "3.2s" : "7s";

  return (
    <div className={`flex w-full max-w-xs flex-col items-center gap-4 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <style>{`
        @keyframes velocityParticleOrbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
      <div className="relative flex h-28 w-28 items-center justify-center">
        <div
          className="absolute inset-2 rounded-full opacity-25 blur-md transition-colors duration-300"
          style={{ backgroundColor: ringColor }}
        />
        <svg viewBox="0 0 100 100" className="h-28 w-28">
          <g style={{ transformOrigin: "50px 50px", animation: `velocityParticleOrbit ${speed} linear infinite` }}>
            {Array.from({ length: 18 }).map((_, idx) => {
              const angle = (idx / 18) * Math.PI * 2;
              const radius = state === "speaking" ? 30 + (idx % 3) * 4 : state === "thinking" ? 26 + (idx % 2) * 8 : 32;
              const cx = 50 + Math.cos(angle) * radius;
              const cy = 50 + Math.sin(angle) * radius;
              return (
                <circle
                  key={idx}
                  cx={cx}
                  cy={cy}
                  r={idx % 3 === 0 ? 2.6 : 1.7}
                  fill={ringColor}
                  opacity={0.45 + (idx % 4) * 0.14}
                />
              );
            })}
          </g>
          <circle cx="50" cy="50" r="14" fill={ringColor} opacity="0.2" />
          <circle cx="50" cy="50" r="7" fill={ringColor} />
        </svg>
      </div>

      <div className="flex flex-wrap justify-center gap-1.5">
        {STATES.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setState(s)}
            className={`rounded-lg px-2.5 py-1 text-[11px] font-medium capitalize transition ${
              state === s
                ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950"
                : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-400"
            }`}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
