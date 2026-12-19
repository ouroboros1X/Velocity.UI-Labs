"use client";

import React, { useState } from "react";
import { Database, Plus, RotateCcw } from "lucide-react";

export type DatabaseBackupSnapshotsBlockVariant = "Snapshots" | "Compact";

export interface DatabaseBackupSnapshotsBlockProps {
  variant?: DatabaseBackupSnapshotsBlockVariant;
  className?: string;
}

const INITIAL_SNAPS = [
  { id: "snap_1218_1800", size: "4.8 GB", region: "us-east-1", status: "Verified" },
  { id: "snap_1218_0600", size: "4.7 GB", region: "us-east-1", status: "Verified" },
];

export function DatabaseBackupSnapshotsBlock({
  variant = "Snapshots",
  className = "",
}: DatabaseBackupSnapshotsBlockProps) {
  const [snaps, setSnaps] = useState(INITIAL_SNAPS);
  const [restoredId, setRestoredId] = useState<string | null>(null);

  const createSnapshot = () => {
    setSnaps((prev) => [
      { id: `snap_manual_${prev.length + 1}`, size: "4.8 GB", region: "us-east-1", status: "Ready" },
      ...prev,
    ]);
  };

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3.5">
        <span className="inline-flex items-center gap-2 text-sm font-semibold">
          <Database className="h-4 w-4 text-sky-500" />
          Postgres Snapshots ({variant})
        </span>
        <button
          type="button"
          onClick={createSnapshot}
          className="inline-flex items-center gap-1 rounded-lg bg-sky-600 px-3 py-1.5 font-semibold text-white hover:bg-sky-500"
        >
          <Plus className="h-3.5 w-3.5" />
          Take Snapshot
        </button>
      </div>

      <div className="space-y-2">
        {snaps.map((s) => (
          <div
            key={s.id}
            className="flex items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div>
              <code className="font-mono font-semibold">{s.id}</code>
              <div className="text-[11px] text-zinc-500">
                {s.size} · {s.region}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setRestoredId(s.id)}
              className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-2.5 py-1 text-[11px] font-medium hover:bg-white dark:border-zinc-700 dark:hover:bg-zinc-800"
            >
              <RotateCcw className="h-3 w-3" />
              {restoredId === s.id ? "Rehearsal OK" : "Test Restore"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
