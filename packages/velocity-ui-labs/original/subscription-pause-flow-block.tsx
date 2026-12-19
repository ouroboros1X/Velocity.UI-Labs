"use client";

import React, { useState } from "react";
import { PauseCircle } from "lucide-react";

export type SubscriptionPauseFlowBlockVariant = "Options" | "Compact";

export interface SubscriptionPauseFlowBlockProps {
  variant?: SubscriptionPauseFlowBlockVariant;
  className?: string;
}

const OPTIONS = [
  { id: "1m", title: "Pause for 1 month", desc: "Keep all workspaces and tokens intact" },
  { id: "2m", title: "Pause for 2 months", desc: "Billing resumes automatically in February" },
  { id: "free", title: "Downgrade to Starter ($0)", desc: "Retain core components without seat fees" },
] as const;

export function SubscriptionPauseFlowBlock({
  variant = "Options",
  className = "",
}: SubscriptionPauseFlowBlockProps) {
  const [choice, setChoice] = useState<string>("1m");
  const [confirmed, setConfirmed] = useState(false);

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center gap-2 pb-3.5 text-sm font-semibold">
        <PauseCircle className="h-4 w-4 text-sky-500" />
        <span>Pause or Adjust Plan ({variant})</span>
      </div>

      <div className="space-y-2">
        {OPTIONS.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => {
              setChoice(opt.id);
              setConfirmed(false);
            }}
            className={`block w-full rounded-xl border p-3 text-left transition ${
              choice === opt.id
                ? "border-sky-500 bg-sky-500/10"
                : "border-zinc-200 dark:border-zinc-800"
            }`}
          >
            <div className="font-semibold">{opt.title}</div>
            <div className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">{opt.desc}</div>
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setConfirmed(true)}
        className="mt-4 w-full rounded-xl bg-zinc-900 py-2 font-semibold text-white dark:bg-sky-500 dark:text-zinc-950"
      >
        {confirmed ? "Subscription Updated" : "Confirm Plan Adjustment"}
      </button>
    </div>
  );
}
