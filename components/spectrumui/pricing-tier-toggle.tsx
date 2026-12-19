"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";

export interface PricingTierToggleProps {
  className?: string;
}

export function PricingTierToggle({ className = "" }: PricingTierToggleProps) {
  const [annual, setAnnual] = useState(true);
  const price = annual ? 24 : 32;

  return (
    <div className={`w-full max-w-xs rounded-2xl border border-zinc-200 bg-white p-5 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Pro Team</span>
        <div className="inline-flex rounded-full bg-zinc-100 p-0.5 text-[11px] dark:bg-zinc-900">
          <button
            type="button"
            onClick={() => setAnnual(false)}
            className={`rounded-full px-2.5 py-0.5 font-medium ${!annual ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-800 dark:text-white" : "text-zinc-500"}`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setAnnual(true)}
            className={`rounded-full px-2.5 py-0.5 font-medium ${annual ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-800 dark:text-white" : "text-zinc-500"}`}
          >
            Annual
          </button>
        </div>
      </div>

      <div className="mt-4 flex items-baseline gap-1">
        <span className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">${price}</span>
        <span className="text-zinc-500">/ seat / mo</span>
      </div>

      <ul className="mt-4 space-y-2 text-zinc-600 dark:text-zinc-400">
        {["Unlimited registry exports", "Velocity MCP team sync", "Priority SSR benchmarks"].map((feat) => (
          <li key={feat} className="flex items-center gap-2">
            <Check className="h-3.5 w-3.5 text-emerald-500" />
            <span>{feat}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
