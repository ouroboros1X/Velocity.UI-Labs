"use client";

import React, { useMemo, useState } from "react";
import { Download, FileCheck2, Filter, Search } from "lucide-react";

export type AuditTrailFilterBlockVariant = "Detailed" | "Compact";

export interface AuditTrailFilterBlockProps {
  variant?: AuditTrailFilterBlockVariant;
  className?: string;
}

const EVENTS = [
  { id: "e1", actor: "elena@acme.io", action: "policy.updated", target: "RBAC / Developer", ip: "198.51.100.14", time: "2m ago", severity: "Medium" },
  { id: "e2", actor: "marcus@acme.io", action: "token.rotated", target: "prod_ingest_key", ip: "203.0.113.42", time: "18m ago", severity: "High" },
  { id: "e3", actor: "sso-sync-bot", action: "member.provisioned", target: "priya@acme.io", ip: "10.24.0.8", time: "1h ago", severity: "Low" },
  { id: "e4", actor: "devon@acme.io", action: "deploy.promoted", target: "edge-us-east-1", ip: "192.0.2.99", time: "3h ago", severity: "Low" },
];

export function AuditTrailFilterBlock({
  variant = "Detailed",
  className = "",
}: AuditTrailFilterBlockProps) {
  const [query, setQuery] = useState("");
  const [severity, setSeverity] = useState<"All" | "High" | "Medium" | "Low">("All");
  const [exported, setExported] = useState(false);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EVENTS.filter((ev) => {
      const sevOk = severity === "All" || ev.severity === severity;
      const qOk =
        !q ||
        ev.actor.toLowerCase().includes(q) ||
        ev.action.toLowerCase().includes(q) ||
        ev.target.toLowerCase().includes(q);
      return sevOk && qOk;
    });
  }, [query, severity]);

  const exportJson = () => {
    navigator.clipboard?.writeText(JSON.stringify(rows, null, 2)).catch(() => {});
    setExported(true);
    setTimeout(() => setExported(false), 1500);
  };

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 p-4 dark:border-zinc-800">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400">
            <FileCheck2 className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold">Security Audit Trail</h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Immutable SOC2 workspace activity · {rows.length} events
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-zinc-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Actor, action, target..."
              className="h-8 w-44 rounded-lg border border-zinc-200 bg-zinc-50 pl-8 pr-2.5 text-xs outline-none focus:border-violet-500 dark:border-zinc-800 dark:bg-zinc-900"
            />
          </div>
          <div className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 px-2 py-1 text-xs dark:border-zinc-800 dark:bg-zinc-900">
            <Filter className="h-3 w-3 text-zinc-400" />
            <select
              value={severity}
              onChange={(e) => setSeverity(e.target.value as typeof severity)}
              className="bg-transparent outline-none"
            >
              <option value="All">All Severity</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
          <button
            type="button"
            onClick={exportJson}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-zinc-900 px-3 text-xs font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950"
          >
            <Download className="h-3.5 w-3.5" />
            {exported ? "Copied JSON" : "Export JSON"}
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-zinc-200 bg-zinc-50/80 text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-400">
              <th className="px-4 py-2.5 font-medium">Actor</th>
              <th className="px-4 py-2.5 font-medium">Action</th>
              <th className="px-4 py-2.5 font-medium">Target</th>
              {variant === "Detailed" && <th className="px-4 py-2.5 font-medium">Source IP</th>}
              <th className="px-4 py-2.5 font-medium">Severity</th>
              <th className="px-4 py-2.5 text-right font-medium">Time</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {rows.map((ev) => (
              <tr key={ev.id} className="hover:bg-zinc-50/80 dark:hover:bg-zinc-900/40">
                <td className="px-4 py-2.5 font-medium">{ev.actor}</td>
                <td className="px-4 py-2.5">
                  <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[11px] dark:bg-zinc-900">
                    {ev.action}
                  </code>
                </td>
                <td className="px-4 py-2.5 text-zinc-600 dark:text-zinc-300">{ev.target}</td>
                {variant === "Detailed" && (
                  <td className="px-4 py-2.5 font-mono text-[11px] text-zinc-500">{ev.ip}</td>
                )}
                <td className="px-4 py-2.5">
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                      ev.severity === "High"
                        ? "bg-rose-500/15 text-rose-600 dark:text-rose-400"
                        : ev.severity === "Medium"
                        ? "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                        : "bg-zinc-500/15 text-zinc-600 dark:text-zinc-400"
                    }`}
                  >
                    {ev.severity}
                  </span>
                </td>
                <td className="px-4 py-2.5 text-right text-zinc-500 dark:text-zinc-400">{ev.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
