"use client";

import React, { useRef, useState } from "react";

export interface AngleKnobProps {
  defaultValue?: number;
  label?: string;
  className?: string;
}

export function AngleKnob({
  defaultValue = 135,
  label = "Gradient Angle",
  className = "",
}: AngleKnobProps) {
  const [angle, setAngle] = useState(defaultValue);
  const dialRef = useRef<HTMLDivElement>(null);

  const updateFromPointer = (clientX: number, clientY: number) => {
    const rect = dialRef.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const deg = Math.round(((Math.atan2(clientY - cy, clientX - cx) * 180) / Math.PI + 450) % 360);
    setAngle(deg);
  };

  return (
    <div className={`inline-flex flex-col items-center gap-3 rounded-2xl border border-zinc-200 bg-white p-4 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <span className="font-medium text-zinc-700 dark:text-zinc-300">{label}</span>
      <div
        ref={dialRef}
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={359}
        aria-valuenow={angle}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromPointer(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) updateFromPointer(e.clientX, e.clientY);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowUp") {
            e.preventDefault();
            setAngle((a) => (a + 15) % 360);
          } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
            e.preventDefault();
            setAngle((a) => (a + 345) % 360);
          }
        }}
        className="relative flex h-24 w-24 cursor-pointer touch-none select-none items-center justify-center rounded-full border-2 border-zinc-200 bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 dark:border-zinc-700 dark:bg-zinc-900"
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{ transform: `rotate(${angle}deg)` }}
        >
          <span className="mx-auto mt-1.5 block h-3 w-3 rounded-full bg-indigo-500 shadow" />
        </div>
        <span className="font-mono text-sm font-bold text-zinc-900 dark:text-zinc-100">{angle}°</span>
      </div>
    </div>
  );
}
