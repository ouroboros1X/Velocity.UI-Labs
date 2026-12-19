"use client";

import React, { useState } from "react";
import { Bell, CalendarClock } from "lucide-react";

export type MaintenanceStatusBannerBlockVariant = "Scheduled" | "Live";

export interface MaintenanceStatusBannerBlockProps {
  variant?: MaintenanceStatusBannerBlockVariant;
  className?: string;
}

export function MaintenanceStatusBannerBlock({
  variant = "Scheduled",
  className = "",
}: MaintenanceStatusBannerBlockProps) {
  const [reminded, setReminded] = useState(false);

  return (
    <div
      className={`w-full rounded-2xl border border-sky-500/30 bg-sky-500/5 p-5 text-zinc-900 dark:text-zinc-100 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-600 dark:text-sky-400">
            <CalendarClock className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold">
              {variant} Database Upgrade — Sunday 02:00 UTC
            </h3>
            <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
              Read replicas stay online. Write operations pause for ~90 seconds in eu-west-1.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setReminded((r) => !r)}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
            reminded
              ? "bg-emerald-600 text-white"
              : "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950"
          }`}
        >
          <Bell className="h-3.5 w-3.5" />
          {reminded ? "Reminder Set" : "Notify Me"}
        </button>
      </div>
    </div>
  );
}
