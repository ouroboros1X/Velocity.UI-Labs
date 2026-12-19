"use client";

import React, { useMemo, useState } from "react";

interface InvoiceRow {
  id: string;
  customer: string;
  amount: number;
  status: "Paid" | "Pending" | "Overdue";
  date: string;
}

const ROWS: InvoiceRow[] = [
  { id: "INV-2041", customer: "Northstar Labs", amount: 1490, status: "Paid", date: "2026-12-14" },
  { id: "INV-2042", customer: "Cobalt Cloud", amount: 890, status: "Pending", date: "2026-12-16" },
  { id: "INV-2043", customer: "Kite Systems", amount: 2400, status: "Overdue", date: "2026-12-02" },
  { id: "INV-2044", customer: "Lumen Studio", amount: 640, status: "Paid", date: "2026-12-18" },
];

export function InvoiceLedgerTableBlock({ variant = "Ledger" }: { variant?: string }) {
  const [filter, setFilter] = useState<"All" | InvoiceRow["status"]>("All");

  const visible = useMemo(
    () => (filter === "All" ? ROWS : ROWS.filter((r) => r.status === filter)),
    [filter],
  );
  const total = visible.reduce((sum, r) => sum + r.amount, 0);

  return (
    <div className="w-full max-w-xl rounded-2xl border border-zinc-200 bg-white p-5 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Invoices ({variant})</h3>
          <p className="text-zinc-500">Total shown: ${total.toLocaleString()}</p>
        </div>
        <div className="flex gap-1">
          {(["All", "Paid", "Pending", "Overdue"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setFilter(s)}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-medium ${
                filter === s ? "bg-zinc-900 text-white dark:bg-indigo-500" : "bg-zinc-100 text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-zinc-200 text-[11px] text-zinc-500 dark:border-zinc-800">
              <th className="py-2 font-medium">Invoice</th>
              <th className="py-2 font-medium">Customer</th>
              <th className="py-2 font-medium">Date</th>
              <th className="py-2 font-medium">Status</th>
              <th className="py-2 text-right font-medium">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {visible.map((row) => (
              <tr key={row.id}>
                <td className="py-2.5 font-mono font-medium text-zinc-900 dark:text-zinc-100">{row.id}</td>
                <td className="py-2.5 text-zinc-700 dark:text-zinc-300">{row.customer}</td>
                <td className="py-2.5 font-mono text-zinc-500">{row.date}</td>
                <td className="py-2.5">
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      row.status === "Paid"
                        ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                        : row.status === "Pending"
                          ? "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                          : "bg-rose-500/15 text-rose-600 dark:text-rose-400"
                    }`}
                  >
                    {row.status}
                  </span>
                </td>
                <td className="py-2.5 text-right font-mono font-semibold text-zinc-900 dark:text-zinc-100">
                  ${row.amount.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function Demo({ variant = "Ledger" }: { variant?: string }) {
  return <InvoiceLedgerTableBlock variant={variant} />;
}

export default Demo;
