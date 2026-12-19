"use client";

import React, { useCallback, useRef, useState } from "react";

export interface HueSliderProps {
  value?: number;
  defaultValue?: number;
  onChange?: (hue: number) => void;
  label?: string;
  className?: string;
}

export function HueSlider({
  value: controlledValue,
  defaultValue = 215,
  onChange,
  label = "Hue",
  className = "",
}: HueSliderProps) {
  const [internal, setInternal] = useState(defaultValue);
  const trackRef = useRef<HTMLDivElement>(null);
  const hue = Math.min(360, Math.max(0, Math.round(controlledValue ?? internal)));

  const updateFromClientX = useCallback(
    (clientX: number) => {
      const rect = trackRef.current?.getBoundingClientRect();
      if (!rect || rect.width <= 0) return;
      const next = Math.round(Math.min(1, Math.max(0, (clientX - rect.left) / rect.width)) * 360);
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
    const step = e.shiftKey ? 15 : 1;
    let next = hue;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") next = Math.min(360, hue + step);
    else if (e.key === "ArrowLeft" || e.key === "ArrowDown") next = Math.max(0, hue - step);
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = 360;
    else return;
    e.preventDefault();
    if (controlledValue === undefined) setInternal(next);
    onChange?.(next);
  };

  const pct = (hue / 360) * 100;
  const hsl = `hsl(${hue}, 90%, 55%)`;

  return (
    <div className={`w-full max-w-xs space-y-2.5 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-zinc-700 dark:text-zinc-300">{label}</span>
        <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
          <span className="h-3.5 w-3.5 rounded-full border border-zinc-300 dark:border-zinc-700" style={{ backgroundColor: hsl }} />
          <span>{hue}deg</span>
        </div>
      </div>

      <div
        ref={trackRef}
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={360}
        aria-valuenow={hue}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onKeyDown={handleKeyDown}
        className="relative h-5 w-full cursor-pointer touch-none select-none rounded-full border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 dark:border-zinc-700"
        style={{
          background:
            "linear-gradient(to right, #ef4444 0%, #eab308 17%, #22c55e 33%, #06b6d4 50%, #3b82f6 67%, #a855f7 83%, #ef4444 100%)",
        }}
      >
        <div
          className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-md"
          style={{ left: `${pct}%`, backgroundColor: hsl }}
        />
      </div>
    </div>
  );
}
