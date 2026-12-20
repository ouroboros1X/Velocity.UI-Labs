"use client";

import React, { useState } from "react";
import { Database, Play } from "lucide-react";

export type SqlQueryWorkbenchBlockVariant = "Split" | "Compact";

export interface SqlQueryWorkbenchBlockProps {
  variant?: SqlQueryWorkbenchBlockVariant;
  className?: string;
}

const QUERIES = [
  {
    id: "top-tenants",
    label: "Top Tenants",
    sql: "SELECT org_id, plan, monthly_events\nFROM billing_usage\nORDER BY monthly_events DESC\nLIMIT 3;",
    ms: 12,
    rows: [
      { org_id: "org_velocity", plan: "Enterprise", monthly_events: "18,420,100" },
      { org_id: "org_northstar", plan: "Pro", monthly_events: "4,910,340" },
      { org_id: "org_kestrel", plan: "Pro", monthly_events: "2,184,900" },
    ],
  },
  {
    id: "error-routes",
    label: "5xx Routes",
    sql: "SELECT route, status_code, hits\nFROM edge_logs\nWHERE status_code >= 500;",
    ms: 9,
    rows: [
      { org_id: "/api/webhook", plan: "502", monthly_events: "14 hits" },
      { org_id: "/api/export", plan: "504", monthly_events: "3 hits" },
    ],
  },
];

export function SqlQueryWorkbenchBlock({
  variant = "Split",
  className = "",
}: SqlQueryWorkbenchBlockProps) {
  const [selectedId, setSelectedId] = useState(QUERIES[0].id);
  const [runs, setRuns] = useState(1);

  const active = QUERIES.find((q) => q.id === selectedId) ?? QUERIES[0];

  return (
    <div
      className={`w-full overflow-hidden rounded-2xl border border-zinc-200 bg-white text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <Database className="h-4 w-4 text-sky-500" />
          <span>SQL Query Workbench</span>
          <span className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 dark:bg-zinc-900">
            {active.ms}ms
          </span>
        </div>
        <div className="flex items-center gap-2">
          {QUERIES.map((q) => (
            <button
              key={q.id}
              type="button"
              onClick={() => setSelectedId(q.id)}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                q.id === active.id
                  ? "bg-sky-500/15 text-sky-600 dark:text-sky-300"
                  : "text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
              }`}
            >
              {q.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setRuns((r) => r + 1)}
            className="inline-flex items-center gap-1 rounded-lg bg-sky-600 px-3 py-1 text-xs font-semibold text-white hover:bg-sky-500"
          >
            <Play className="h-3 w-3" />
            Run #{runs}
          </button>
        </div>
      </div>

      <div className={variant === "Split" ? "grid lg:grid-cols-2" : "divide-y divide-zinc-200 dark:divide-zinc-800"}>
        <pre className="overflow-x-auto bg-zinc-950 p-4 font-mono text-xs text-sky-200">
          {active.sql}
        </pre>
        <div className="overflow-x-auto p-3">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-zinc-200 text-zinc-500 dark:border-zinc-800">
                <th className="py-2 pr-3 font-medium">Identifier</th>
                <th className="py-2 pr-3 font-medium">Plan / Code</th>
                <th className="py-2 text-right font-medium">Metric</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {active.rows.map((row, i) => (
                <tr key={i}>
                  <td className="py-2 pr-3 font-mono font-medium">{row.org_id}</td>
                  <td className="py-2 pr-3">{row.plan}</td>
                  <td className="py-2 text-right font-mono tabular-nums">{row.monthly_events}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
