"use client";

import React, { useState } from "react";
import { Download, FileCheck } from "lucide-react";

export type AuditComplianceExportBlockVariant = "Export" | "Compact";

export interface AuditComplianceExportBlockProps {
  variant?: AuditComplianceExportBlockVariant;
  className?: string;
}

export function AuditComplianceExportBlock({
  variant = "Export",
  className = "",
}: AuditComplianceExportBlockProps) {
  const [format, setFormat] = useState<"CSV" | "JSONL">("JSONL");
  const [signed, setSigned] = useState(true);
  const [exported, setExported] = useState(false);

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center gap-2 pb-3.5 text-sm font-semibold">
        <FileCheck className="h-4 w-4 text-emerald-500" />
        <span>SOC2 Audit Archive Export ({variant})</span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1.5">
          {(["CSV", "JSONL"] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => {
                setFormat(f);
                setExported(false);
              }}
              className={`rounded-lg border px-3 py-1.5 font-mono font-medium ${
                format === f
                  ? "border-emerald-500 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                  : "border-zinc-200 dark:border-zinc-800"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setSigned((s) => !s)}
          className="text-[11px] text-zinc-600 dark:text-zinc-400"
        >
          SHA-256 Manifest: <strong>{signed ? "Included" : "Off"}</strong>
        </button>

        <button
          type="button"
          onClick={() => setExported(true)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-1.5 font-semibold text-white dark:bg-emerald-500 dark:text-zinc-950"
        >
          <Download className="h-3.5 w-3.5" />
          {exported ? `Prepared ${format}` : `Export ${format}`}
        </button>
      </div>
    </div>
  );
}
