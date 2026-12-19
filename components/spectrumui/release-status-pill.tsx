"use client";

import React, { useState } from "react";
import { AlertTriangle, CheckCircle2, Clock, Loader2 } from "lucide-react";

export interface ReleaseStatusPillProps {
  className?: string;
}

const STAGES = [
  { id: "queued", label: "Queued", detail: "Waiting for runner slot", color: "text-zinc-500 bg-zinc-500/10" },
  { id: "building", label: "Building", detail: "Compiling edge bundle", color: "text-sky-600 dark:text-sky-400 bg-sky-500/10" },
  { id: "healthy", label: "Healthy", detail: "Live on 14 regions", color: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10" },
  { id: "degraded", label: "Degraded", detail: "Elevated p95 in fra1", color: "text-amber-600 dark:text-amber-400 bg-amber-500/10" },
] as const;

export function ReleaseStatusPill({ className = "" }: ReleaseStatusPillProps) {
  const [idx, setIdx] = useState(2);
  const stage = STAGES[idx];

  const renderIcon = () => {
    if (stage.id === "queued") return <Clock className="h-3.5 w-3.5" />;
    if (stage.id === "building") return <Loader2 className="h-3.5 w-3.5 animate-spin" />;
    if (stage.id === "healthy") return <CheckCircle2 className="h-3.5 w-3.5" />;
    return <AlertTriangle className="h-3.5 w-3.5" />;
  };

  return (
    <button
      type="button"
      onClick={() => setIdx((i) => (i + 1) % STAGES.length)}
      className={`inline-flex items-center gap-2.5 rounded-full border border-zinc-200 bg-white px-3.5 py-2 text-xs text-zinc-900 shadow-sm transition hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:bg-zinc-900 ${className}`}
    >
      <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 font-semibold ${stage.color}`}>
        {renderIcon()}
        {stage.label}
      </span>
      <span className="text-zinc-500 dark:text-zinc-400">{stage.detail}</span>
    </button>
  );
}
