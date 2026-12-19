"use client";

import React, { useCallback, useRef, useState } from "react";

export interface AlphaSliderProps {
  value?: number;
  defaultValue?: number;
  color?: string;
  onChange?: (value: number) => void;
  label?: string;
  className?: string;
}

export function AlphaSlider({
  value: controlledValue,
  defaultValue = 0.72,
  color = "#6366f1",
  onChange,
  label = "Opacity",
  className = "",
}: AlphaSliderProps) {
  const [internal, setInternal] = useState(defaultValue);
  const trackRef = useRef<HTMLDivElement>(null);
  const value = Math.min(1, Math.max(0, controlledValue ?? internal));

  const updateFromClientX = useCallback(
    (clientX: number) => {
      const rect = trackRef.current?.getBoundingClientRect();
      if (!rect || rect.width <= 0) return;
      const next = Math.round(Math.min(1, Math.max(0, (clientX - rect.left) / rect.width)) * 100) / 100;
      if (controlledValue === undefined) setInternal(next);
      onChange?.(next);
    },
    [controlledValue, onChange],
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.buttons === 0 && e.pointerType === "mouse") return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) updateFromClientX(e.clientX);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 0.1 : 0.01;
    let next = value;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") next = Math.min(1, value + step);
    else if (e.key === "ArrowLeft" || e.key === "ArrowDown") next = Math.max(0, value - step);
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = 1;
    else return;
    e.preventDefault();
    const rounded = Math.round(next * 100) / 100;
    if (controlledValue === undefined) setInternal(rounded);
    onChange?.(rounded);
  };

  const pct = Math.round(value * 100);

  return (
    <div className={`w-full max-w-xs space-y-2.5 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-zinc-700 dark:text-zinc-300">{label}</span>
        <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
          <span
            className="h-3.5 w-3.5 rounded border border-zinc-300 dark:border-zinc-700"
            style={{ backgroundColor: color, opacity: value }}
          />
          <span>{pct}%</span>
        </div>
      </div>

      <div
        ref={trackRef}
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onKeyDown={handleKeyDown}
        className="relative h-5 w-full cursor-pointer touch-none select-none overflow-hidden rounded-full border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 dark:border-zinc-700"
        style={{
          backgroundImage:
            "linear-gradient(45deg, #d4d4d8 25%, transparent 25%), linear-gradient(-45deg, #d4d4d8 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #d4d4d8 75%), linear-gradient(-45deg, transparent 75%, #d4d4d8 75%)",
          backgroundSize: "10px 10px",
          backgroundPosition: "0 0, 0 5px, 5px -5px, -5px 0",
        }}
      >
        <div
          className="absolute inset-0"
          style={{ background: `linear-gradient(to right, transparent, ${color})` }}
        />
        <div
          className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-zinc-900 shadow-md dark:bg-white"
          style={{ left: `${pct}%` }}
        />
      </div>
    </div>
  );
}
