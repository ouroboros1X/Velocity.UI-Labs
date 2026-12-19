"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";

type Col = "Backlog" | "In Progress" | "Done";

interface TaskCard {
  id: string;
  title: string;
  tag: string;
  col: Col;
}

const COLS: Col[] = ["Backlog", "In Progress", "Done"];

export function KanbanSprintBoardBlock({ variant = "Board" }: { variant?: string }) {
  const [tasks, setTasks] = useState<TaskCard[]>([
    { id: "1", title: "Audit keyboard focus rings", tag: "A11y", col: "Backlog" },
    { id: "2", title: "Ship Batch 8 blocks", tag: "UI", col: "In Progress" },
    { id: "3", title: "Verify MCP smoke suite", tag: "MCP", col: "Done" },
  ]);

  const advance = (id: string) =>
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const nextCol = COLS[(COLS.indexOf(t.col) + 1) % COLS.length];
        return { ...t, col: nextCol };
      }),
    );

  return (
    <div className="w-full space-y-3 rounded-2xl border border-zinc-200 bg-white p-5 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Sprint Board ({variant})</span>
        <span className="font-mono text-[11px] text-zinc-500">{tasks.length} tasks</span>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        {COLS.map((col) => (
          <div key={col} className="rounded-xl border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="mb-2 flex items-center justify-between font-semibold text-zinc-700 dark:text-zinc-300">
              <span>{col}</span>
              <span className="font-mono text-[10px] text-zinc-400">{tasks.filter((t) => t.col === col).length}</span>
            </div>
            <div className="space-y-2">
              {tasks
                .filter((t) => t.col === col)
                .map((task) => (
                  <div key={task.id} className="rounded-lg border border-zinc-200 bg-white p-2.5 shadow-2xs dark:border-zinc-800 dark:bg-zinc-950">
                    <span className="rounded bg-indigo-500/10 px-1.5 py-0.5 font-mono text-[10px] text-indigo-600 dark:text-indigo-400">
                      {task.tag}
                    </span>
                    <div className="mt-1.5 font-medium text-zinc-900 dark:text-zinc-100">{task.title}</div>
                    <button
                      type="button"
                      onClick={() => advance(task.id)}
                      className="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold text-zinc-500 hover:text-indigo-500"
                    >
                      <span>Move stage</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Demo({ variant = "Board" }: { variant?: string }) {
  return <KanbanSprintBoardBlock variant={variant} />;
}

export default Demo;
