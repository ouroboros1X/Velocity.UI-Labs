"use client";

import React, { useState } from "react";
import { Building2, Check } from "lucide-react";

export type EnterpriseQuoteRequestBlockVariant = "Builder" | "Compact";

export interface EnterpriseQuoteRequestBlockProps {
  variant?: EnterpriseQuoteRequestBlockVariant;
  className?: string;
}

export function EnterpriseQuoteRequestBlock({
  variant = "Builder",
  className = "",
}: EnterpriseQuoteRequestBlockProps) {
  const [seats, setSeats] = useState(100);
  const [hipaa, setHipaa] = useState(false);
  const [sent, setSent] = useState(false);

  const estimate = seats * 18 + (hipaa ? 400 : 0);

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3.5">
        <span className="inline-flex items-center gap-2 text-sm font-semibold">
          <Building2 className="h-4 w-4 text-indigo-500" />
          Enterprise Quote ({variant})
        </span>
        <span className="font-mono text-base font-bold">${estimate.toLocaleString()}/mo</span>
      </div>

      <label className="block">
        <div className="flex justify-between font-medium">
          <span>Seats</span>
          <span className="font-mono">{seats}</span>
        </div>
        <input
          type="range"
          min={50}
          max={500}
          step={25}
          value={seats}
          onChange={(e) => {
            setSeats(Number(e.target.value));
            setSent(false);
          }}
          className="mt-1.5 w-full accent-indigo-500"
        />
      </label>

      <div className="mt-3 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setHipaa((h) => !h)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.5 dark:border-zinc-800"
        >
          {hipaa && <Check className="h-3.5 w-3.5 text-emerald-500" />}
          HIPAA BAA (+$400/mo)
        </button>

        <button
          type="button"
          onClick={() => setSent(true)}
          className="rounded-lg bg-indigo-600 px-3.5 py-1.5 font-semibold text-white hover:bg-indigo-500"
        >
          {sent ? "Quote Requested" : "Request Quote"}
        </button>
      </div>
    </div>
  );
}
