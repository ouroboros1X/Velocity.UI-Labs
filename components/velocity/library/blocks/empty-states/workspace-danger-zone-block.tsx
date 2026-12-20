"use client";

import React, { useState } from "react";
import { AlertTriangle, Trash2 } from "lucide-react";

export type WorkspaceDangerZoneBlockVariant = "Confirm" | "Compact";

export interface WorkspaceDangerZoneBlockProps {
  variant?: WorkspaceDangerZoneBlockVariant;
  className?: string;
}

export function WorkspaceDangerZoneBlock({
  variant = "Confirm",
  className = "",
}: WorkspaceDangerZoneBlockProps) {
  const [confirmText, setConfirmText] = useState("");
  const [deleted, setDeleted] = useState(false);

  const canDelete = confirmText.trim() === "velocity-core";

  return (
    <div
      className={`w-full rounded-2xl border border-rose-500/40 bg-rose-500/5 p-5 text-xs text-zinc-900 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center gap-2 text-sm font-semibold text-rose-600 dark:text-rose-400">
        <AlertTriangle className="h-4 w-4" />
        <span>Danger Zone ({variant})</span>
      </div>
      <p className="mt-1 text-zinc-600 dark:text-zinc-400">
        Type <code className="font-mono font-semibold">velocity-core</code> to confirm permanent workspace deletion.
      </p>

      <div className="mt-3 flex gap-2">
        <input
          type="text"
          value={confirmText}
          onChange={(e) => {
            setConfirmText(e.target.value);
            setDeleted(false);
          }}
          placeholder="velocity-core"
          className="h-9 flex-1 rounded-lg border border-rose-300 bg-white px-3 font-mono outline-none dark:border-rose-900 dark:bg-zinc-950"
        />
        <button
          type="button"
          disabled={!canDelete}
          onClick={() => setDeleted(true)}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-rose-600 px-3.5 font-semibold text-white transition hover:bg-rose-500 disabled:opacity-40"
        >
          <Trash2 className="h-3.5 w-3.5" />
          {deleted ? "Deleted" : "Delete"}
        </button>
      </div>
    </div>
  );
}
