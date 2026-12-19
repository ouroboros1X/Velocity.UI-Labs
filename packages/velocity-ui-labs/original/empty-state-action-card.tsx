"use client";

import React, { useState } from "react";
import { Inbox, Lock, WifiOff } from "lucide-react";

export interface EmptyStateActionCardProps {
  className?: string;
}

const MODES = {
  empty: { title: "No projects yet", desc: "Create your first workspace project to begin.", icon: Inbox },
  locked: { title: "Access restricted", desc: "Request Admin permissions to view billing.", icon: Lock },
  offline: { title: "Connection lost", desc: "Reconnect to sync latest registry updates.", icon: WifiOff },
} as const;

type Mode = keyof typeof MODES;

export function EmptyStateActionCard({ className = "" }: EmptyStateActionCardProps) {
  const [mode, setMode] = useState<Mode>("empty");
  const current = MODES[mode];
  const Icon = current.icon;

  return (
    <div
      className={`w-full max-w-sm rounded-2xl border border-dashed border-zinc-300 bg-white p-5 text-center text-xs text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-100 text-zinc-500 dark:bg-zinc-900">
        <Icon className="h-5 w-5" />
      </div>
      <div className="mt-2.5 text-sm font-semibold">{current.title}</div>
      <p className="mt-1 text-zinc-500 dark:text-zinc-400">{current.desc}</p>
      <div className="mt-3 flex justify-center gap-1.5">
        {(Object.keys(MODES) as Mode[]).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`rounded-lg px-2.5 py-1 text-[11px] font-medium capitalize ${
              mode === m
                ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950"
                : "bg-zinc-100 text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400"
            }`}
          >
            {m}
          </button>
        ))}
      </div>
    </div>
  );
}
