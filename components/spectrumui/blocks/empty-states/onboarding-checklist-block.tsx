"use client";

import React, { useState } from "react";
import { CheckCircle2, Circle, Rocket, Sparkles } from "lucide-react";

export type OnboardingChecklistBlockVariant = "Guided" | "Minimal";

export interface OnboardingChecklistBlockProps {
  variant?: OnboardingChecklistBlockVariant;
  className?: string;
}

const TASKS = [
  { id: "t1", title: "Connect GitHub repository", detail: "Enable preview deployments on every pull request", eta: "1 min" },
  { id: "t2", title: "Install Velocity CLI & registry", detail: "Run npx velocity-ui init in your workspace", eta: "2 min" },
  { id: "t3", title: "Configure production secrets", detail: "Add API_KEY and WEBHOOK_SECRET env vars", eta: "2 min" },
  { id: "t4", title: "Invite your first teammate", detail: "Assign Admin or Editor permissions", eta: "1 min" },
];

export function OnboardingChecklistBlock({
  variant = "Guided",
  className = "",
}: OnboardingChecklistBlockProps) {
  const [doneIds, setDoneIds] = useState<string[]>(["t1", "t2"]);

  const toggle = (id: string) => {
    setDoneIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const pct = Math.round((doneIds.length / TASKS.length) * 100);

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <Rocket className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold">Workspace Launch Checklist</h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {doneIds.length} of {TASKS.length} setup steps completed
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
          <Sparkles className="h-3 w-3" />
          {pct}%
        </span>
      </div>

      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
        <div
          className="h-full rounded-full bg-emerald-500 transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="mt-4 space-y-2">
        {TASKS.map((task) => {
          const checked = doneIds.includes(task.id);
          return (
            <button
              key={task.id}
              type="button"
              onClick={() => toggle(task.id)}
              className={`flex w-full items-start justify-between gap-3 rounded-xl border p-3 text-left transition ${
                checked
                  ? "border-emerald-500/30 bg-emerald-500/5"
                  : "border-zinc-200 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900/60"
              }`}
            >
              <div className="flex items-start gap-2.5">
                {checked ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                ) : (
                  <Circle className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
                )}
                <div>
                  <div
                    className={`text-xs font-semibold ${
                      checked ? "text-zinc-500 line-through dark:text-zinc-400" : ""
                    }`}
                  >
                    {task.title}
                  </div>
                  {variant === "Guided" && (
                    <div className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                      {task.detail}
                    </div>
                  )}
                </div>
              </div>
              <span className="shrink-0 rounded bg-zinc-100 px-1.5 py-0.5 text-[10px] font-medium text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">
                {task.eta}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
