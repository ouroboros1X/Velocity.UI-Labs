"use client";

import React, { useState } from "react";

export interface PulsatingButtonProps {
  label?: string;
  pulseColor?: string;
  className?: string;
}

export function PulsatingButton({
  label = "Deploy Live",
  pulseColor = "rgba(99, 102, 241, 0.55)",
  className = "",
}: PulsatingButtonProps) {
  const [count, setCount] = useState(0);

  return (
    <div className={`inline-flex items-center justify-center p-4 ${className}`}>
      <style>{`
        @keyframes velocityHaloPulse {
          0%, 100% { transform: scale(1); opacity: 0.7; }
          50% { transform: scale(1.16); opacity: 0.15; }
        }
      `}</style>
      <button
        type="button"
        onClick={() => setCount((c) => c + 1)}
        className="relative inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white shadow-md transition hover:bg-indigo-500 active:scale-95"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-xl"
          style={{
            boxShadow: `0 0 0 4px ${pulseColor}`,
            animation: "velocityHaloPulse 1.8s ease-in-out infinite",
          }}
        />
        <span className="relative z-10">
          {label} {count > 0 ? `(${count})` : ""}
        </span>
      </button>
    </div>
  );
}
