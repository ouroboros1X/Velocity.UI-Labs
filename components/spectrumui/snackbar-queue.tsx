"use client";

import React, { useState } from "react";
import { X } from "lucide-react";

export interface SnackbarItem {
  id: number;
  message: string;
  tone: "info" | "success" | "warn";
}

export interface SnackbarQueueProps {
  className?: string;
}

export function SnackbarQueue({ className = "" }: SnackbarQueueProps) {
  const [queue, setQueue] = useState<SnackbarItem[]>([
    { id: 1, message: "Registry cache synchronized", tone: "success" },
    { id: 2, message: "2 packages queued for verification", tone: "info" },
  ]);

  const pushToast = (tone: SnackbarItem["tone"]) => {
    const label =
      tone === "success" ? "Deployment promoted to production" : tone === "warn" ? "Rate limit at 82%" : "Background index started";
    setQueue((prev) => [...prev.slice(-2), { id: Date.now(), message: label, tone }]);
  };

  const dismiss = (id: number) => setQueue((prev) => prev.filter((item) => item.id !== id));

  return (
    <div className={`w-full max-w-sm space-y-3 rounded-2xl border border-zinc-200 bg-white p-4 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="flex items-center justify-between gap-2">
        <span className="font-semibold text-zinc-900 dark:text-zinc-100">Queue ({queue.length})</span>
        <div className="flex gap-1.5">
          {(["info", "success", "warn"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => pushToast(t)}
              className="rounded-lg border border-zinc-200 px-2 py-1 text-[11px] capitalize hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
            >
              +{t}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-1.5">
        {queue.length === 0 && (
          <div className="rounded-xl border border-dashed border-zinc-200 py-4 text-center text-zinc-400 dark:border-zinc-800">
            No active notifications
          </div>
        )}
        {queue.map((item) => (
          <div
            key={item.id}
            role="status"
            className="flex items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div className="flex items-center gap-2">
              <span
                className={`h-2 w-2 rounded-full ${
                  item.tone === "success" ? "bg-emerald-500" : item.tone === "warn" ? "bg-amber-500" : "bg-indigo-500"
                }`}
              />
              <span className="text-zinc-800 dark:text-zinc-200">{item.message}</span>
            </div>
            <button
              type="button"
              aria-label="Dismiss notification"
              onClick={() => dismiss(item.id)}
              className="text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
