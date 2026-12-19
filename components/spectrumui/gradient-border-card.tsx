"use client";

import React, { useState } from "react";

export interface GradientBorderCardProps {
  title?: string;
  description?: string;
  className?: string;
}

export function GradientBorderCard({
  title = "Conic Border Surface",
  description = "Smooth rotating gradient border with crisp inner surface contrast.",
  className = "",
}: GradientBorderCardProps) {
  const [animate, setAnimate] = useState(true);

  return (
    <div className={`relative w-full max-w-xs overflow-hidden rounded-2xl p-[1.5px] shadow-md ${className}`}>
      <style>{`
        @keyframes velocitySpinGradient {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[80%]"
        style={{
          background: "conic-gradient(from 0deg, #6366f1, #06b6d4, #ec4899, #f59e0b, #6366f1)",
          animation: animate ? "velocitySpinGradient 5s linear infinite" : "none",
        }}
      />
      <div className="relative rounded-[14.5px] bg-white p-5 text-xs dark:bg-zinc-950">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{title}</h3>
          <button
            type="button"
            onClick={() => setAnimate((a) => !a)}
            className="rounded-md border border-zinc-200 px-2 py-0.5 text-[10px] text-zinc-500 dark:border-zinc-800"
          >
            {animate ? "Pause" : "Spin"}
          </button>
        </div>
        <p className="mt-1.5 leading-relaxed text-zinc-600 dark:text-zinc-400">{description}</p>
      </div>
    </div>
  );
}
