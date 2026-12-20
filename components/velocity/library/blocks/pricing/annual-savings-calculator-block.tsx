"use client";

import React, { useState } from "react";
import { PiggyBank } from "lucide-react";

export type AnnualSavingsCalculatorBlockVariant = "Calculator" | "Compact";

export interface AnnualSavingsCalculatorBlockProps {
  variant?: AnnualSavingsCalculatorBlockVariant;
  className?: string;
}

export function AnnualSavingsCalculatorBlock({
  variant = "Calculator",
  className = "",
}: AnnualSavingsCalculatorBlockProps) {
  const [seats, setSeats] = useState(15);
  const monthlyCost = seats * 29 * 12;
  const annualCost = seats * 24 * 12;
  const saved = monthlyCost - annualCost;

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3.5">
        <span className="inline-flex items-center gap-2 text-sm font-semibold">
          <PiggyBank className="h-4 w-4 text-emerald-500" />
          Annual Billing Savings ({variant})
        </span>
        <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-semibold text-emerald-600 dark:text-emerald-400">
          Save ${saved.toLocaleString()}/yr
        </span>
      </div>

      <label className="block">
        <div className="flex justify-between font-medium">
          <span>Workspace Seats</span>
          <span className="font-mono">{seats} seats</span>
        </div>
        <input
          type="range"
          min={5}
          max={100}
          step={5}
          value={seats}
          onChange={(e) => setSeats(Number(e.target.value))}
          className="mt-1.5 w-full accent-emerald-500"
        />
      </label>

      <div className="mt-4 grid grid-cols-2 gap-3 text-center">
        <div className="rounded-xl bg-zinc-50 p-3 dark:bg-zinc-900">
          <div className="text-[11px] text-zinc-500">Monthly Billed</div>
          <div className="mt-1 font-mono text-base font-bold line-through opacity-60">
            ${monthlyCost.toLocaleString()}
          </div>
        </div>
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3">
          <div className="text-[11px] text-emerald-600 dark:text-emerald-400">Annual Plan</div>
          <div className="mt-1 font-mono text-base font-bold">${annualCost.toLocaleString()}</div>
        </div>
      </div>
    </div>
  );
}
