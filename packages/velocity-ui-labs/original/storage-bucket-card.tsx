"use client";

import React, { useState } from "react";
import { FolderArchive, Trash2 } from "lucide-react";

export interface StorageBucketCardProps {
  className?: string;
}

export function StorageBucketCard({ className = "" }: StorageBucketCardProps) {
  const [logsGb, setLogsGb] = useState(14);
  const imagesGb = 36;
  const backupsGb = 28;
  const capacityGb = 100;
  const used = imagesGb + backupsGb + logsGb;

  return (
    <div
      className={`w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-4 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <FolderArchive className="h-4 w-4 text-amber-500" />
          <span>prod-assets-s3</span>
        </div>
        <span className="font-mono text-xs text-zinc-500">
          {used} / {capacityGb} GB
        </span>
      </div>

      <div className="flex h-3 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
        <div className="bg-sky-500" style={{ width: `${imagesGb}%` }} />
        <div className="bg-violet-500" style={{ width: `${backupsGb}%` }} />
        <div className="bg-amber-500 transition-all" style={{ width: `${logsGb}%` }} />
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-600 dark:text-zinc-400">
        <span className="inline-flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-sky-500" /> Media ({imagesGb}GB)
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-violet-500" /> Backups ({backupsGb}GB)
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-amber-500" /> Logs ({logsGb}GB)
        </span>
      </div>

      <button
        type="button"
        onClick={() => setLogsGb((g) => (g > 2 ? 2 : 14))}
        className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-zinc-200 py-1.5 text-xs font-medium hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
      >
        <Trash2 className="h-3.5 w-3.5 text-amber-500" />
        {logsGb > 2 ? "Prune Old Logs (-12 GB)" : "Restore Sample Logs"}
      </button>
    </div>
  );
}
