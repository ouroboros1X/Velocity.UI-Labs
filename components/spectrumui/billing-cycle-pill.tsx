"use client";

import React, { useState } from "react";

export interface BillingCyclePillProps {
  className?: string;
}

export function BillingCyclePill({ className = "" }: BillingCyclePillProps) {
  const [annual, setAnnual] = useState(true);

  return (
    <div
      className={`inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-zinc-100 p-1 text-xs dark:border-zinc-800 dark:bg-zinc-900 ${className}`}
    >
      <button
        type="button"
        onClick={() => setAnnual(false)}
        className={`rounded-full px-3 py-1 font-medium transition ${
          !annual
            ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-zinc-100"
            : "text-zinc-500"
        }`}
      >
        Monthly
      </button>
      <button
        type="button"
        onClick={() => setAnnual(true)}
        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-medium transition ${
          annual
            ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-zinc-100"
            : "text-zinc-500"
        }`}
      >
        <span>Annual</span>
        <span className="rounded-full bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
          Save 20%
        </span>
      </button>
    </div>
  );
}
