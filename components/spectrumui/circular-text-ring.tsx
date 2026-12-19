"use client";

import React, { useId, useState } from "react";

export interface CircularTextRingProps {
  text?: string;
  size?: number;
  className?: string;
}

export function CircularTextRing({
  text = "VELOCITY UI • ORIGINAL COMPONENTS • ",
  size = 148,
  className = "",
}: CircularTextRingProps) {
  const pathId = useId().replace(/:/g, "");
  const [fast, setFast] = useState(false);

  return (
    <div
      onMouseEnter={() => setFast(true)}
      onMouseLeave={() => setFast(false)}
      className={`relative inline-flex items-center justify-center rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}
    >
      <style>{`
        @keyframes velocitySpinRing {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
      <svg
        width={size}
        height={size}
        viewBox="0 0 140 140"
        style={{ animation: `velocitySpinRing ${fast ? "4s" : "14s"} linear infinite` }}
      >
        <defs>
          <path id={pathId} d="M 70, 70 m -48, 0 a 48,48 0 1,1 96,0 a 48,48 0 1,1 -96,0" />
        </defs>
        <text className="fill-zinc-800 text-[10.5px] font-semibold uppercase tracking-[0.22em] dark:fill-zinc-200">
          <textPath href={`#${pathId}`}>{text}</textPath>
        </text>
      </svg>
      <span className="pointer-events-none absolute font-mono text-[10px] text-zinc-500">
        {fast ? "4s" : "14s"}
      </span>
    </div>
  );
}
