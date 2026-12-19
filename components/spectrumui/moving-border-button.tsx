"use client";

import React, { useState } from "react";

export interface MovingBorderButtonProps {
  label?: string;
  className?: string;
}

export function MovingBorderButton({
  label = "Explore Components",
  className = "",
}: MovingBorderButtonProps) {
  const [clicks, setClicks] = useState(0);

  return (
    <div className={`inline-block ${className}`}>
      <style>{`
        @keyframes velocityOrbitBorder {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
      <button
        type="button"
        onClick={() => setClicks((c) => c + 1)}
        className="relative inline-flex overflow-hidden rounded-full p-[1.5px] shadow-md active:scale-95"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[120%]"
          style={{
            background: "conic-gradient(from 0deg, transparent 72%, #6366f1 88%, #06b6d4 96%, transparent 100%)",
            animation: "velocityOrbitBorder 2.6s linear infinite",
          }}
        />
        <span className="relative z-10 rounded-full bg-zinc-950 px-5 py-2 text-xs font-semibold text-white">
          {label} {clicks > 0 ? `(${clicks})` : ""}
        </span>
      </button>
    </div>
  );
}
