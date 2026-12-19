"use client";

import React, { useState } from "react";
import { AlertCircle } from "lucide-react";

export interface PopconfirmInlineProps {
  className?: string;
}

export function PopconfirmInline({ className = "" }: PopconfirmInlineProps) {
  const [open, setOpen] = useState(true);
  const [status, setStatus] = useState<"active" | "deleted">("active");

  return (
    <div
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
      className={`relative inline-flex flex-col items-start gap-2 text-xs ${className}`}
    >
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 font-semibold text-rose-600 hover:bg-rose-500/15 dark:text-rose-400"
        >
          {status === "deleted" ? "Deleted (Undo?)" : "Delete deployment"}
        </button>
        {status === "deleted" && (
          <button
            type="button"
            onClick={() => setStatus("active")}
            className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400"
          >
            Restore
          </button>
        )}
      </div>

      {open && (
        <div
          role="dialog"
          aria-label="Confirm deletion"
          className="w-60 rounded-2xl border border-zinc-200 bg-white p-3.5 shadow-lg dark:border-zinc-800 dark:bg-zinc-950"
        >
          <div className="flex items-start gap-2">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
            <div>
              <div className="font-semibold text-zinc-900 dark:text-zinc-100">Delete preview branch?</div>
              <p className="mt-0.5 text-[11px] text-zinc-500">This removes the ephemeral URL immediately.</p>
            </div>
          </div>
          <div className="mt-3 flex justify-end gap-1.5">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg border border-zinc-200 px-2.5 py-1 text-[11px] dark:border-zinc-800"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                setStatus("deleted");
                setOpen(false);
              }}
              className="rounded-lg bg-rose-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-rose-500"
            >
              Confirm
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
