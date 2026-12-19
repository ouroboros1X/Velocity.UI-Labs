"use client";

import React, { useState } from "react";
import { AlertTriangle, CheckCircle2, XCircle } from "lucide-react";

export type ResultStatus = "success" | "warning" | "error";

export interface ResultStatusCardProps {
  initialStatus?: ResultStatus;
  className?: string;
}

const CONFIG: Record<ResultStatus, { title: string; subtitle: string }> = {
  success: { title: "Package Verified", subtitle: "All TypeScript exports and registry checks passed cleanly." },
  warning: { title: "Peer Dependency Notice", subtitle: "Ensure tailwindcss@^4 is installed in your host app." },
  error: { title: "Verification Failed", subtitle: "Fix unresolved module imports before publishing to npm." },
};

export function ResultStatusCard({ initialStatus = "success", className = "" }: ResultStatusCardProps) {
  const [status, setStatus] = useState<ResultStatus>(initialStatus);
  const info = CONFIG[status];

  return (
    <div className={`w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-5 text-center text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-900">
        {status === "success" && <CheckCircle2 className="h-6 w-6 text-emerald-500" />}
        {status === "warning" && <AlertTriangle className="h-6 w-6 text-amber-500" />}
        {status === "error" && <XCircle className="h-6 w-6 text-rose-500" />}
      </div>
      <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{info.title}</h3>
      <p className="mt-1 text-zinc-500 dark:text-zinc-400">{info.subtitle}</p>
      <div className="mt-4 flex justify-center gap-1.5">
        {(["success", "warning", "error"] as const).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setStatus(s)}
            className={`rounded-lg px-2.5 py-1 text-[11px] font-medium capitalize ${
              status === s ? "bg-zinc-900 text-white dark:bg-indigo-500" : "border border-zinc-200 text-zinc-600 dark:border-zinc-800 dark:text-zinc-400"
            }`}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
