"use client";

import React, { useMemo, useState } from "react";
import { Users } from "lucide-react";

export interface PricingSeatSliderProps {
  className?: string;
}

export function PricingSeatSlider({ className = "" }: PricingSeatSliderProps) {
  const [seats, setSeats] = useState(15);

  const pricing = useMemo(() => {
    const rate = seats >= 50 ? 14 : seats >= 20 ? 18 : 22;
    const discount = seats >= 50 ? "36% volume discount" : seats >= 20 ? "18% team discount" : "Standard rate";
    return { rate, discount, total: seats * rate };
  }, [seats]);

  return (
    <div
      className={`w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-4 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <Users className="h-4 w-4 text-emerald-500" />
          <span>Team Seat Estimator</span>
        </div>
        <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
          {pricing.discount}
        </span>
      </div>

      <div className="mt-3 flex items-baseline justify-between">
        <div>
          <span className="text-2xl font-bold tabular-nums">${pricing.total}</span>
          <span className="text-xs text-zinc-500"> / month</span>
        </div>
        <span className="font-mono text-xs text-zinc-500">
          {seats} seats × ${pricing.rate}
        </span>
      </div>

      <input
        type="range"
        min={1}
        max={100}
        value={seats}
        onChange={(e) => setSeats(Number(e.target.value))}
        className="mt-3 w-full accent-emerald-500"
      />

      <div className="mt-1 flex justify-between text-[10px] text-zinc-400">
        <span>1 seat</span>
        <span>20 seats (-18%)</span>
        <span>50+ (-36%)</span>
      </div>
    </div>
  );
}
