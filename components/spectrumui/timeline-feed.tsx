"use client";

import React, { useState } from "react";

export interface TimelineEvent {
  id: string;
  title: string;
  time: string;
  kind: "deploy" | "verify" | "alert";
  detail: string;
}

export interface TimelineFeedProps {
  events?: TimelineEvent[];
  className?: string;
}

const DEFAULT_EVENTS: TimelineEvent[] = [
  { id: "1", title: "Production build verified", time: "2m ago", kind: "verify", detail: "8/8 static pages rendered cleanly." },
  { id: "2", title: "Registry synced to MCP", time: "14m ago", kind: "deploy", detail: "All tools & search resources updated." },
  { id: "3", title: "Heap threshold warning", time: "1h ago", kind: "alert", detail: "Raised Node heap limit to 4096 MB." },
];

export function TimelineFeed({ events = DEFAULT_EVENTS, className = "" }: TimelineFeedProps) {
  const [filter, setFilter] = useState<"all" | TimelineEvent["kind"]>("all");
  const visible = filter === "all" ? events : events.filter((e) => e.kind === filter);

  return (
    <div className={`w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-4 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="mb-3 flex items-center justify-between">
        <span className="font-semibold text-zinc-900 dark:text-zinc-100">Activity Timeline</span>
        <div className="flex gap-1">
          {(["all", "deploy", "verify", "alert"] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setFilter(k)}
              className={`rounded px-2 py-0.5 text-[10px] capitalize ${
                filter === k ? "bg-indigo-500 text-white" : "bg-zinc-100 text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400"
              }`}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      <ol className="relative ml-2 space-y-3 border-l border-zinc-200 pl-4 dark:border-zinc-800">
        {visible.map((ev) => (
          <li key={ev.id} className="relative">
            <span
              className={`absolute -left-[21px] top-1 h-2.5 w-2.5 rounded-full border-2 border-white dark:border-zinc-950 ${
                ev.kind === "alert" ? "bg-amber-500" : ev.kind === "verify" ? "bg-emerald-500" : "bg-indigo-500"
              }`}
            />
            <div className="flex items-center justify-between">
              <span className="font-medium text-zinc-900 dark:text-zinc-100">{ev.title}</span>
              <span className="font-mono text-[10px] text-zinc-400">{ev.time}</span>
            </div>
            <p className="mt-0.5 text-zinc-500 dark:text-zinc-400">{ev.detail}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
