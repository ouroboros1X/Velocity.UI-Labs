"use client";

import React, { useMemo, useState } from "react";
import { Activity, AlertCircle, Gauge, TrendingUp } from "lucide-react";

export type BillingUsageForecastBlockVariant = "Forecast" | "Compact";

export interface BillingUsageForecastBlockProps {
  variant?: BillingUsageForecastBlockVariant;
  className?: string;
}

export function BillingUsageForecastBlock({
  variant = "Forecast",
  className = "",
}: BillingUsageForecastBlockProps) {
  const [seats, setSeats] = useState(18);
  const [apiCallsMillions, setApiCallsMillions] = useState(12);
  const [storageGb, setStorageGb] = useState(450);
  const [budgetCap, setBudgetCap] = useState(850);

  const breakdown = useMemo(() => {
    const seatCost = seats * 19;
    const apiCost = Math.max(0, apiCallsMillions - 5) * 28;
    const storageCost = Math.max(0, storageGb - 100) * 0.25;
    const projected = Math.round(seatCost + apiCost + storageCost);
    const overBudget = projected > budgetCap;
    const utilization = Math.min(100, Math.round((projected / Math.max(1, budgetCap)) * 100));
    return { seatCost, apiCost, storageCost: Math.round(storageCost), projected, overBudget, utilization };
  }, [seats, apiCallsMillions, storageGb, budgetCap]);

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 pb-4 dark:border-zinc-800">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
            <TrendingUp className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold">Monthly Usage & Spend Forecast</h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Simulate seats, API volume, and storage against your spend cap
            </p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold tabular-nums">${breakdown.projected}</div>
          <div className="text-[11px] text-zinc-500 dark:text-zinc-400">Projected / month</div>
        </div>
      </div>

      <div className={`mt-4 grid gap-4 ${variant === "Compact" ? "sm:grid-cols-2" : "lg:grid-cols-2"}`}>
        <div className="space-y-3.5">
          <label className="block text-xs">
            <div className="flex justify-between font-medium">
              <span>Team Seats ($19/seat)</span>
              <span className="tabular-nums text-sky-600 dark:text-sky-400">{seats} seats</span>
            </div>
            <input
              type="range"
              min={5}
              max={60}
              value={seats}
              onChange={(e) => setSeats(Number(e.target.value))}
              className="mt-1.5 w-full accent-sky-500"
            />
          </label>

          <label className="block text-xs">
            <div className="flex justify-between font-medium">
              <span>Edge API Calls (5M included)</span>
              <span className="tabular-nums text-sky-600 dark:text-sky-400">{apiCallsMillions}M / mo</span>
            </div>
            <input
              type="range"
              min={2}
              max={35}
              value={apiCallsMillions}
              onChange={(e) => setApiCallsMillions(Number(e.target.value))}
              className="mt-1.5 w-full accent-sky-500"
            />
          </label>

          <label className="block text-xs">
            <div className="flex justify-between font-medium">
              <span>Artifact Storage (100 GB included)</span>
              <span className="tabular-nums text-sky-600 dark:text-sky-400">{storageGb} GB</span>
            </div>
            <input
              type="range"
              min={50}
              max={2000}
              step={50}
              value={storageGb}
              onChange={(e) => setStorageGb(Number(e.target.value))}
              className="mt-1.5 w-full accent-sky-500"
            />
          </label>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/60">
          <div>
            <div className="flex items-center justify-between text-xs font-medium">
              <span className="inline-flex items-center gap-1.5">
                <Gauge className="h-3.5 w-3.5 text-sky-500" />
                Budget Cap (${budgetCap})
              </span>
              <span className={breakdown.overBudget ? "text-rose-500" : "text-emerald-500"}>
                {breakdown.utilization}% used
              </span>
            </div>
            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
              <div
                className={`h-full rounded-full transition-all ${
                  breakdown.overBudget ? "bg-rose-500" : "bg-sky-500"
                }`}
                style={{ width: `${breakdown.utilization}%` }}
              />
            </div>

            <div className="mt-3 flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400">
              <span>Adjust Alert Cap</span>
              <input
                type="number"
                min={200}
                max={5000}
                step={50}
                value={budgetCap}
                onChange={(e) => setBudgetCap(Math.max(100, Number(e.target.value) || 100))}
                className="w-20 rounded border border-zinc-200 bg-white px-2 py-1 text-right font-mono text-xs text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
              />
            </div>
          </div>

          <div className="mt-4 space-y-1.5 border-t border-zinc-200 pt-3 text-xs dark:border-zinc-800">
            <div className="flex justify-between">
              <span className="text-zinc-500 dark:text-zinc-400">Seats</span>
              <span className="tabular-nums font-medium">${breakdown.seatCost}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500 dark:text-zinc-400">API Overage</span>
              <span className="tabular-nums font-medium">${breakdown.apiCost}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500 dark:text-zinc-400">Storage Overage</span>
              <span className="tabular-nums font-medium">${breakdown.storageCost}</span>
            </div>
          </div>

          {breakdown.overBudget ? (
            <div className="mt-3 flex items-center gap-1.5 rounded-lg bg-rose-500/10 px-2.5 py-2 text-[11px] text-rose-600 dark:text-rose-400">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              Projected spend exceeds cap by ${breakdown.projected - budgetCap}.
            </div>
          ) : (
            <div className="mt-3 flex items-center gap-1.5 rounded-lg bg-emerald-500/10 px-2.5 py-2 text-[11px] text-emerald-600 dark:text-emerald-400">
              <Activity className="h-3.5 w-3.5 shrink-0" />
              Within monthly budget with ${budgetCap - breakdown.projected} headroom.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
