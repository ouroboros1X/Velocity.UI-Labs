"use client";

import React, { useState } from "react";

export interface ScrollVelocityTextProps {
  text?: string;
  className?: string;
}

export function ScrollVelocityText({
  text = "VELOCITY UI • ORIGINAL COMPONENTS •",
  className = "",
}: ScrollVelocityTextProps) {
  const [turbo, setTurbo] = useState(false);
  const dur = turbo ? "4s" : "12s";

  return (
    <div className={`w-full max-w-md space-y-2 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 p-4 text-white shadow-sm dark:border-zinc-800 ${className}`}>
      <style>{`
        @keyframes velocityKineticLeft {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes velocityKineticRight {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
      `}</style>
      <div className="flex items-center justify-between text-[11px] text-zinc-400">
        <span>Kinetic Velocity</span>
        <button
          type="button"
          onClick={() => setTurbo((t) => !t)}
          className={`rounded px-2 py-0.5 font-mono ${turbo ? "bg-indigo-500 text-white" : "bg-zinc-900 text-zinc-300"}`}
        >
          {turbo ? "2.5x Speed" : "1x Speed"}
        </button>
      </div>

      <div className="overflow-hidden whitespace-nowrap py-1">
        <div
          className="inline-block text-xl font-black tracking-tight text-white"
          style={{ animation: `velocityKineticLeft ${dur} linear infinite` }}
        >
          {text} {text} {text} {text}
        </div>
      </div>

      <div className="overflow-hidden whitespace-nowrap py-1">
        <div
          className="inline-block text-xl font-black tracking-tight text-indigo-400"
          style={{ animation: `velocityKineticRight ${dur} linear infinite` }}
        >
          {text} {text} {text} {text}
        </div>
      </div>
    </div>
  );
}
