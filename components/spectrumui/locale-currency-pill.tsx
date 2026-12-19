"use client";

import React, { useState } from "react";
import { Globe } from "lucide-react";

export interface LocaleCurrencyPillProps {
  className?: string;
}

const LOCALES = [
  { locale: "en-US", currency: "USD", amount: 29 },
  { locale: "de-DE", currency: "EUR", amount: 27 },
  { locale: "ja-JP", currency: "JPY", amount: 4400 },
  { locale: "en-IN", currency: "INR", amount: 2400 },
] as const;

export function LocaleCurrencyPill({ className = "" }: LocaleCurrencyPillProps) {
  const [idx, setIdx] = useState(0);
  const current = LOCALES[idx];
  const formatted = new Intl.NumberFormat(current.locale, {
    style: "currency",
    currency: current.currency,
  }).format(current.amount);

  return (
    <button
      type="button"
      onClick={() => setIdx((i) => (i + 1) % LOCALES.length)}
      className={`inline-flex items-center gap-2.5 rounded-full border border-zinc-200 bg-white px-3.5 py-2 text-xs text-zinc-900 shadow-sm transition hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:bg-zinc-900 ${className}`}
    >
      <Globe className="h-3.5 w-3.5 text-emerald-500" />
      <span className="font-mono text-[11px] text-zinc-500">{current.locale}</span>
      <span className="font-semibold tabular-nums">{formatted}/mo</span>
    </button>
  );
}
