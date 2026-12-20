"use client";

import React, { useState } from "react";
import { Calculator } from "lucide-react";

export type UsageInvoiceEstimatorBlockVariant = "Estimator" | "Compact";

export interface UsageInvoiceEstimatorBlockProps {
  variant?: UsageInvoiceEstimatorBlockVariant;
  className?: string;
}

export function UsageInvoiceEstimatorBlock({
  variant = "Estimator",
  className = "",
}: UsageInvoiceEstimatorBlockProps) {
  const [seats, setSeats] = useState(12);
  const [prioritySupport, setPrioritySupport] = useState(true);

  const total = seats * 24 + (prioritySupport ? 99 : 0);

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3.5">
        <span className="inline-flex items-center gap-2 text-sm font-semibold">
          <Calculator className="h-4 w-4 text-emerald-500" />
          Enterprise Invoice Estimator ({variant})
        </span>
        <span className="text-lg font-bold tabular-nums">${total}/mo</span>
      </div>

      <label className="block">
        <div className="flex justify-between font-medium">
          <span>Licensed Seats ($24/seat)</span>
          <span className="font-mono">{seats} seats</span>
        </div>
        <input
          type="range"
          min={5}
          max={50}
          value={seats}
          onChange={(e) => setSeats(Number(e.target.value))}
          className="mt-1.5 w-full accent-emerald-500"
        />
      </label>

      <button
        type="button"
        onClick={() => setPrioritySupport((p) => !p)}
        className="mt-3 flex w-full items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2.5 dark:border-zinc-800 dark:bg-zinc-900"
      >
        <span>24/7 Priority SLA (+$99/mo)</span>
        <span className="font-semibold">{prioritySupport ? "Included" : "Excluded"}</span>
      </button>
    </div>
  );
}
