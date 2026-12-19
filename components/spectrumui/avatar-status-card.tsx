"use client";

import React, { useState } from "react";

export interface AvatarStatusCardProps {
  className?: string;
}

const STATUSES = [
  { id: "online", label: "Online", dot: "bg-emerald-500" },
  { id: "focus", label: "Deep Focus", dot: "bg-violet-500" },
  { id: "meeting", label: "In Meeting", dot: "bg-amber-500" },
  { id: "offline", label: "Offline", dot: "bg-zinc-400" },
] as const;

export function AvatarStatusCard({ className = "" }: AvatarStatusCardProps) {
  const [statusId, setStatusId] = useState<(typeof STATUSES)[number]["id"]>("online");
  const [note, setNote] = useState("Reviewing Batch 19 PRs");

  const current = STATUSES.find((s) => s.id === statusId) ?? STATUSES[0];

  return (
    <div
      className={`w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-4 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center gap-3">
        <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-xs font-bold text-white">
          VK
          <span
            className={`absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white dark:border-zinc-950 ${current.dot}`}
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-xs font-semibold">Vinayak K.</div>
          <div className="truncate text-[11px] text-zinc-500 dark:text-zinc-400">
            {current.label} · {note}
          </div>
        </div>
      </div>

      <input
        type="text"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Update status note..."
        className="mt-3 h-8 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 text-xs outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900"
      />

      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {STATUSES.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setStatusId(s.id)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium transition ${
              statusId === s.id
                ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
                : "border-zinc-200 text-zinc-600 dark:border-zinc-800 dark:text-zinc-400"
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}
