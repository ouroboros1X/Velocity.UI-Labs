"use client";

import React, { useState } from "react";
import { Award, Sparkles } from "lucide-react";

export interface ConfettiMilestoneCardProps {
  className?: string;
}

export function ConfettiMilestoneCard({ className = "" }: ConfettiMilestoneCardProps) {
  const [celebrated, setCelebrated] = useState(false);

  return (
    <div
      className={`relative w-full max-w-sm overflow-hidden rounded-2xl border border-zinc-200 bg-white p-4 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/15 text-amber-500">
            <Award className="h-4 w-4" />
          </div>
          <div>
            <div className="font-semibold">1,000+ Components Goal</div>
            <div className="text-[11px] text-zinc-500">Batch C-002 Active Milestone</div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setCelebrated((c) => !c)}
          className="inline-flex items-center gap-1 rounded-lg bg-amber-500 px-3 py-1.5 font-semibold text-zinc-950 hover:bg-amber-400"
        >
          <Sparkles className="h-3.5 w-3.5" />
          {celebrated ? "Claimed!" : "Celebrate"}
        </button>
      </div>
    </div>
  );
}
