"use client";

import React, { useState } from "react";
import { Check, Copy, Database } from "lucide-react";

export interface SqlQueryPillProps {
  className?: string;
}

const DIALECTS = {
  PostgreSQL: "SELECT id, email, created_at FROM users WHERE active = TRUE ORDER BY created_at DESC LIMIT 25;",
  MySQL: "SELECT id, email, created_at FROM users WHERE active = 1 ORDER BY created_at DESC LIMIT 25;",
  SQLite: "SELECT id, email, created_at FROM users WHERE active = 1 ORDER BY datetime(created_at) DESC LIMIT 25;",
} as const;

type Dialect = keyof typeof DIALECTS;

export function SqlQueryPill({ className = "" }: SqlQueryPillProps) {
  const [dialect, setDialect] = useState<Dialect>("PostgreSQL");
  const [copied, setCopied] = useState(false);

  const sql = DIALECTS[dialect];

  const handleCopy = () => {
    navigator.clipboard?.writeText(sql).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      className={`w-full max-w-xl rounded-2xl border border-zinc-200 bg-white p-3.5 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <Database className="h-3.5 w-3.5 text-sky-500" />
          <span>SQL Query Snippet</span>
        </div>
        <div className="flex items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 p-0.5 dark:border-zinc-800 dark:bg-zinc-900">
          {(Object.keys(DIALECTS) as Dialect[]).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDialect(d)}
              className={`rounded-md px-2 py-0.5 text-[11px] font-medium transition ${
                dialect === d
                  ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-zinc-100"
                  : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-zinc-950 px-3 py-2.5 font-mono text-[11px] text-sky-200 dark:border-zinc-800">
        <code className="overflow-x-auto whitespace-nowrap">{sql}</code>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy SQL query"
          className="inline-flex shrink-0 items-center gap-1 rounded-md bg-zinc-800 px-2 py-1 text-[10px] font-medium text-zinc-200 transition hover:bg-zinc-700"
        >
          {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}
