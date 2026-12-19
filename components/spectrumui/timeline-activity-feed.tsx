"use client";

import React, { useMemo, useState } from "react";
import { GitCommit, Rocket, ShieldAlert } from "lucide-react";

export interface TimelineActivityFeedProps {
  className?: string;
}

const EVENTS = [
  { id: "t1", type: "Deploys", text: "Promoted v2.22.0 to production", time: "4m ago", icon: Rocket },
  { id: "t2", type: "Commits", text: "Merged PR #251 (Add radial gauge)", time: "22m ago", icon: GitCommit },
  { id: "t3", type: "Alerts", text: "Latency spike resolved in fra1", time: "1h ago", icon: ShieldAlert },
] as const;

export function TimelineActivityFeed({ className = "" }: TimelineActivityFeedProps) {
  const [filter, setFilter] = useState("All");
  const visible = useMemo(
    () => (filter === "All" ? EVENTS : EVENTS.filter((e) => e.type === filter)),
    [filter]
  );

  return (
    <div
      className={`w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-4 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3">
        <span className="font-semibold">Activity Timeline</span>
        <div className="flex gap-1">
          {["All", "Deploys", "Commits", "Alerts"].map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${
                filter === f
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950"
                  : "text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2.5 border-l border-zinc-200 pl-3.5 dark:border-zinc-800">
        {visible.map((ev) => {
          const Icon = ev.icon;
          return (
            <div key={ev.id} className="relative flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <Icon className="h-3.5 w-3.5 text-indigo-500" />
                <span>{ev.text}</span>
              </div>
              <span className="shrink-0 text-[10px] text-zinc-400">{ev.time}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
