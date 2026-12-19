"use client";

import React, { useState } from "react";
import { Zap } from "lucide-react";

export type CreditPackTopupBlockVariant = "Packs" | "Compact";

export interface CreditPackTopupBlockProps {
  variant?: CreditPackTopupBlockVariant;
  className?: string;
}

const PACKS = [
  { id: "p25", credits: "25,000", price: 25 },
  { id: "p100", credits: "120,000", price: 100 },
  { id: "p500", credits: "650,000", price: 500 },
] as const;

export function CreditPackTopupBlock({
  variant = "Packs",
  className = "",
}: CreditPackTopupBlockProps) {
  const [selectedId, setSelectedId] = useState<string>("p100");
  const [autoRecharge, setAutoRecharge] = useState(true);
  const [purchased, setPurchased] = useState(false);

  const selected = PACKS.find((p) => p.id === selectedId) ?? PACKS[1];

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3.5">
        <span className="inline-flex items-center gap-2 text-sm font-semibold">
          <Zap className="h-4 w-4 text-amber-500" />
          Compute Credit Top-up ({variant})
        </span>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-3">
        {PACKS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              setSelectedId(p.id);
              setPurchased(false);
            }}
            className={`rounded-xl border p-3 text-left transition ${
              selectedId === p.id
                ? "border-amber-500 bg-amber-500/10"
                : "border-zinc-200 dark:border-zinc-800"
            }`}
          >
            <div className="text-base font-bold">${p.price}</div>
            <div className="mt-0.5 text-[11px] text-zinc-500">{p.credits} credits</div>
          </button>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setAutoRecharge((a) => !a)}
          className="text-[11px] text-zinc-600 dark:text-zinc-400"
        >
          Auto-recharge below 10%: <strong>{autoRecharge ? "ON" : "OFF"}</strong>
        </button>
        <button
          type="button"
          onClick={() => setPurchased(true)}
          className="rounded-lg bg-zinc-900 px-3.5 py-2 font-semibold text-white dark:bg-amber-500 dark:text-zinc-950"
        >
          {purchased ? "Credits Added!" : `Purchase $${selected.price}`}
        </button>
      </div>
    </div>
  );
}
