"use client";

import React, { useState } from "react";
import { Grid3X3 } from "lucide-react";

export type CohortRetentionTableBlockVariant = "All" | "Enterprise";

export interface CohortRetentionTableBlockProps {
  variant?: CohortRetentionTableBlockVariant;
  className?: string;
}

const COHORTS = {
  All: [
    { month: "Sep", values: [100, 74, 61, 55] },
    { month: "Oct", values: [100, 78, 66, null] },
    { month: "Nov", values: [100, 82, null, null] },
  ],
  Enterprise: [
    { month: "Sep", values: [100, 91, 86, 84] },
    { month: "Oct", values: [100, 93, 88, null] },
    { month: "Nov", values: [100, 95, null, null] },
  ],
} as const;

export function CohortRetentionTableBlock({
  variant = "All",
  className = "",
}: CohortRetentionTableBlockProps) {
  const [segment, setSegment] = useState<"All" | "Enterprise">(variant);
  const rows = COHORTS[segment];

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-4">
        <span className="inline-flex items-center gap-2 text-sm font-semibold">
          <Grid3X3 className="h-4 w-4 text-emerald-500" />
          Monthly Cohort Retention
        </span>
        <div className="flex gap-1 rounded-lg bg-zinc-100 p-0.5 dark:bg-zinc-900">
          {(["All", "Enterprise"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSegment(s)}
              className={`rounded px-2.5 py-1 text-[11px] font-medium ${
                segment === s
                  ? "bg-white text-zinc-900 shadow-2xs dark:bg-zinc-800 dark:text-zinc-100"
                  : "text-zinc-500"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <table className="w-full text-center font-mono text-xs">
        <thead>
          <tr className="text-zinc-400">
            <th className="py-1.5 text-left font-sans">Cohort</th>
            <th className="py-1.5">M0</th>
            <th className="py-1.5">M1</th>
            <th className="py-1.5">M2</th>
            <th className="py-1.5">M3</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
          {rows.map((r) => (
            <tr key={r.month}>
              <td className="py-2 text-left font-sans font-semibold">{r.month}</td>
              {r.values.map((v, i) => (
                <td key={i} className="p-1">
                  {v !== null ? (
                    <span
                      className="block rounded py-1 font-semibold"
                      style={{
                        backgroundColor: `rgba(16, 185, 129, ${(v / 100) * 0.35})`,
                      }}
                    >
                      {v}%
                    </span>
                  ) : (
                    <span className="text-zinc-400">—</span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
