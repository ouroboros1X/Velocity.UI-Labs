"use client";

import React, { useMemo, useState } from "react";
import { Download, Receipt } from "lucide-react";

export type InvoiceHistoryTableBlockVariant = "Detailed" | "Compact";

export interface InvoiceHistoryTableBlockProps {
  variant?: InvoiceHistoryTableBlockVariant;
  className?: string;
}

const INVOICES = [
  { id: "INV-2026-12", date: "Dec 01, 2026", amount: "$290.00", status: "Paid" },
  { id: "INV-2026-11", date: "Nov 01, 2026", amount: "$290.00", status: "Paid" },
  { id: "INV-2026-10", date: "Oct 01, 2026", amount: "$240.00", status: "Open" },
];

export function InvoiceHistoryTableBlock({
  variant = "Detailed",
  className = "",
}: InvoiceHistoryTableBlockProps) {
  const [filter, setFilter] = useState<"All" | "Paid" | "Open">("All");
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  const rows = useMemo(
    () => (filter === "All" ? INVOICES : INVOICES.filter((i) => i.status === filter)),
    [filter]
  );

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <Receipt className="h-4 w-4 text-sky-500" />
          <span>Invoice History ({variant})</span>
        </div>
        <div className="flex gap-1">
          {(["All", "Paid", "Open"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setFilter(s)}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                filter === s
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950"
                  : "bg-zinc-100 text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
        {rows.map((inv) => (
          <div key={inv.id} className="flex items-center justify-between py-2.5 text-xs">
            <div>
              <div className="font-mono font-semibold">{inv.id}</div>
              <div className="text-[11px] text-zinc-500">{inv.date}</div>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-semibold tabular-nums">{inv.amount}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                  inv.status === "Paid"
                    ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                    : "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                }`}
              >
                {inv.status}
              </span>
              <button
                type="button"
                onClick={() => setDownloadedId(inv.id)}
                className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-2 py-1 text-[11px] hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
              >
                <Download className="h-3 w-3" />
                {downloadedId === inv.id ? "Saved" : "PDF"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
