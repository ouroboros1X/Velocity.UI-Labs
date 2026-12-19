"use client";

import React, { useState } from "react";
import { CheckCircle2, Database, Play } from "lucide-react";

export type DatabaseMigrationRunnerBlockVariant = "Queue" | "Compact";

export interface DatabaseMigrationRunnerBlockProps {
  variant?: DatabaseMigrationRunnerBlockVariant;
  className?: string;
}

const INITIAL_MIGRATIONS = [
  { id: "20261218_01_add_rbac_index", status: "Applied" },
  { id: "20261218_02_audit_partition", status: "Pending" },
  { id: "20261218_03_webhook_replay_col", status: "Pending" },
];

export function DatabaseMigrationRunnerBlock({
  variant = "Queue",
  className = "",
}: DatabaseMigrationRunnerBlockProps) {
  const [items, setItems] = useState(INITIAL_MIGRATIONS);

  const applyAll = () => {
    setItems((prev) => prev.map((m) => ({ ...m, status: "Applied" })));
  };

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3.5">
        <span className="inline-flex items-center gap-2 text-sm font-semibold">
          <Database className="h-4 w-4 text-sky-500" />
          SQL Migration Runner ({variant})
        </span>
        <button
          type="button"
          onClick={applyAll}
          className="inline-flex items-center gap-1 rounded-lg bg-sky-600 px-3 py-1.5 font-semibold text-white hover:bg-sky-500"
        >
          <Play className="h-3.5 w-3.5" />
          Apply Pending
        </button>
      </div>

      <div className="space-y-2">
        {items.map((m) => (
          <div
            key={m.id}
            className="flex items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2.5 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <code className="font-mono">{m.id}.sql</code>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                m.status === "Applied"
                  ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                  : "bg-amber-500/15 text-amber-600 dark:text-amber-400"
              }`}
            >
              {m.status === "Applied" && <CheckCircle2 className="h-3 w-3" />}
              {m.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
