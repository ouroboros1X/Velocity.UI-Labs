"use client";

import React, { useState } from "react";
import { Calendar, FileSpreadsheet } from "lucide-react";

export type DataExportSchedulerBlockVariant = "Schedule" | "Compact";

export interface DataExportSchedulerBlockProps {
  variant?: DataExportSchedulerBlockVariant;
  className?: string;
}

export function DataExportSchedulerBlock({
  variant = "Schedule",
  className = "",
}: DataExportSchedulerBlockProps) {
  const [format, setFormat] = useState<"CSV" | "Parquet" | "JSON">("CSV");
  const [cadence, setCadence] = useState<"Daily" | "Weekly" | "Monthly">("Weekly");
  const [scheduled, setScheduled] = useState(false);

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center gap-2 pb-4 text-xs font-semibold">
        <FileSpreadsheet className="h-4 w-4 text-emerald-500" />
        <span>Automated Export Scheduler ({variant})</span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <div className="text-[11px] font-medium text-zinc-500">Export Format</div>
          <div className="mt-1.5 flex gap-1.5">
            {(["CSV", "Parquet", "JSON"] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => {
                  setFormat(f);
                  setScheduled(false);
                }}
                className={`flex-1 rounded-lg border py-1.5 text-xs font-medium ${
                  format === f
                    ? "border-emerald-500 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                    : "border-zinc-200 dark:border-zinc-800"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="text-[11px] font-medium text-zinc-500">Delivery Cadence</div>
          <div className="mt-1.5 flex gap-1.5">
            {(["Daily", "Weekly", "Monthly"] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => {
                  setCadence(c);
                  setScheduled(false);
                }}
                className={`flex-1 rounded-lg border py-1.5 text-xs font-medium ${
                  cadence === c
                    ? "border-emerald-500 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                    : "border-zinc-200 dark:border-zinc-800"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setScheduled(true)}
        className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-zinc-900 py-2 text-xs font-semibold text-white dark:bg-emerald-500 dark:text-zinc-950"
      >
        <Calendar className="h-3.5 w-3.5" />
        {scheduled ? `Scheduled ${cadence} ${format} Export` : `Save ${cadence} ${format} Job`}
      </button>
    </div>
  );
}
