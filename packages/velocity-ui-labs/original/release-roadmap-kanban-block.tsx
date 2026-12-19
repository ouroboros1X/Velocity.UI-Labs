"use client";

import React, { useState } from "react";
import { ArrowBigUp, Milestone } from "lucide-react";

export type ReleaseRoadmapKanbanBlockVariant = "Board" | "Compact";

export interface ReleaseRoadmapKanbanBlockProps {
  variant?: ReleaseRoadmapKanbanBlockVariant;
  className?: string;
}

const ITEMS = [
  { id: "r1", col: "Planned", title: "Figma Token Sync CLI", votes: 48 },
  { id: "r2", col: "In Progress", title: "MCP Live Component Diff", votes: 84 },
  { id: "r3", col: "Shipped", title: "Standalone Registry Exports", votes: 129 },
];

export function ReleaseRoadmapKanbanBlock({
  variant = "Board",
  className = "",
}: ReleaseRoadmapKanbanBlockProps) {
  const [voted, setVoted] = useState<string[]>(["r2"]);

  const toggleVote = (id: string) => {
    setVoted((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-4">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <Milestone className="h-4 w-4 text-emerald-500" />
          <span>Public Product Roadmap ({variant})</span>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        {ITEMS.map((item) => {
          const isVoted = voted.includes(item.id);
          const count = item.votes + (isVoted ? 1 : 0);
          return (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-zinc-900/60"
            >
              <div>
                <span className="rounded-full bg-zinc-200 px-2 py-0.5 text-[10px] font-semibold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                  {item.col}
                </span>
                <div className="mt-2 text-xs font-semibold">{item.title}</div>
              </div>
              <button
                type="button"
                onClick={() => toggleVote(item.id)}
                className={`mt-3 inline-flex w-fit items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                  isVoted
                    ? "border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                    : "border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950"
                }`}
              >
                <ArrowBigUp className="h-3.5 w-3.5" />
                {count}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
