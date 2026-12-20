"use client";

import React, { useState } from "react";
import { CheckCircle2, Circle, ListChecks } from "lucide-react";

export type OnboardingChecklistProgressBlockVariant = "Checklist" | "Compact";

export interface OnboardingChecklistProgressBlockProps {
  variant?: OnboardingChecklistProgressBlockVariant;
  className?: string;
}

const STEPS = [
  { id: "s1", label: "Verify workspace domain" },
  { id: "s2", label: "Install Velocity CLI" },
  { id: "s3", label: "Invite engineering team" },
];

export function OnboardingChecklistProgressBlock({
  variant = "Checklist",
  className = "",
}: OnboardingChecklistProgressBlockProps) {
  const [done, setDone] = useState<string[]>(["s1"]);

  const toggle = (id: string) => {
    setDone((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const pct = Math.round((done.length / STEPS.length) * 100);

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3">
        <span className="inline-flex items-center gap-2 text-sm font-semibold">
          <ListChecks className="h-4 w-4 text-emerald-500" />
          Launch Progress ({variant})
        </span>
        <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400">{pct}%</span>
      </div>

      <div className="mb-3 h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
        <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${pct}%` }} />
      </div>

      <div className="space-y-2">
        {STEPS.map((s) => {
          const checked = done.includes(s.id);
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => toggle(s.id)}
              className="flex w-full items-center gap-2.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-left dark:border-zinc-800 dark:bg-zinc-900"
            >
              {checked ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              ) : (
                <Circle className="h-4 w-4 text-zinc-400" />
              )}
              <span className={checked ? "text-zinc-400 line-through" : "font-medium"}>{s.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
