"use client";

import React, { useState } from "react";
import { Star } from "lucide-react";

export interface RatingHalfStarsProps {
  defaultValue?: number;
  className?: string;
}

export function RatingHalfStars({ defaultValue = 3.5, className = "" }: RatingHalfStarsProps) {
  const [value, setValue] = useState(defaultValue);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      setValue((v) => Math.min(5, v + 0.5));
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      setValue((v) => Math.max(0, v - 0.5));
    }
  };

  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label="Precision rating"
      aria-valuemin={0}
      aria-valuemax={5}
      aria-valuenow={value}
      onKeyDown={handleKeyDown}
      className={`inline-flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-xs shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 dark:border-zinc-800 dark:bg-zinc-950 ${className}`}
    >
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((n) => {
          const full = value >= n;
          const half = !full && value >= n - 0.5;
          return (
            <div key={n} className="relative h-5 w-5">
              <Star className="h-5 w-5 text-zinc-300 dark:text-zinc-700" />
              {(full || half) && (
                <div className="absolute inset-0 overflow-hidden" style={{ width: full ? "100%" : "50%" }}>
                  <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
                </div>
              )}
              <button
                type="button"
                aria-label={`Rate ${n - 0.5} stars`}
                onClick={() => setValue(n - 0.5)}
                className="absolute inset-y-0 left-0 w-1/2 cursor-pointer"
              />
              <button
                type="button"
                aria-label={`Rate ${n} stars`}
                onClick={() => setValue(n)}
                className="absolute inset-y-0 right-0 w-1/2 cursor-pointer"
              />
            </div>
          );
        })}
      </div>
      <span className="font-mono font-semibold text-zinc-700 dark:text-zinc-300">{value.toFixed(1)}</span>
    </div>
  );
}
