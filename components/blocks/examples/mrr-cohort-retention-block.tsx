"use client";

import React, { useState } from "react";

const COHORTS = [
  { month: "Sep", m1: 100, m2: 92, m3: 88, m4: 84 },
  { month: "Oct", m1: 100, m2: 94, m3: 90, m4: 87 },
  { month: "Nov", m1: 100, m2: 96, m3: 93, m4: null },
  { month: "Dec", m1: 100, m2: 97, m3: null, m4: null },
];

export function MrrCohortRetentionBlock({ variant = "Cohort" }: { variant?: string }) {
  const [highlight, setHighlight] = useState<string | null>(null);

  const cellClass = (val: number | null) => {
    if (val === null) return "bg-zinc-100 text-zinc-400 dark:bg-zinc-900";
    if (val >= 95) return "bg-emerald-500/20 text-emerald-700 dark:text-emerald-300";
    if (val >= 88) return "bg-indigo-500/15 text-indigo-700 dark:text-indigo-300";
    return "bg-amber-500/15 text-amber-700 dark:text-amber-300";
  };

  return (
    <div className="w-full max-w-lg rounded-2xl border border-zinc-200 bg-white p-5 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Net MRR Retention ({variant})</h3>
          <p className="text-zinc-500">{highlight ?? "Hover any cohort cell to inspect"}</p>
        </div>
        <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
          112% NRR
        </span>
      </div>

      <table className="w-full border-separate border-spacing-1 text-center font-mono text-[11px]">
        <thead>
          <tr className="text-zinc-500">
            <th className="text-left font-sans font-medium">Cohort</th>
            <th>M1</th>
            <th>M2</th>
            <th>M3</th>
            <th>M4</th>
          </tr>
        </thead>
        <tbody>
          {COHORTS.map((c) => (
            <tr key={c.month}>
              <td className="text-left font-sans font-medium text-zinc-900 dark:text-zinc-100">{c.month}</td>
              {([c.m1, c.m2, c.m3, c.m4] as const).map((v, idx) => (
                <td key={idx}>
                  <div
                    onMouseEnter={() => setHighlight(v !== null ? `${c.month} Month ${idx + 1}: ${v}% retained` : null)}
                    className={`rounded-lg py-1.5 font-semibold ${cellClass(v)}`}
                  >
                    {v !== null ? `${v}%` : "—"}
                  </div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Demo({ variant = "Cohort" }: { variant?: string }) {
  return <MrrCohortRetentionBlock variant={variant} />;
}

export default Demo;
