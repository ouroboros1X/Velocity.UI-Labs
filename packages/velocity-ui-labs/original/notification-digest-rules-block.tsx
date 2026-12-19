"use client";

import React, { useState } from "react";
import { BellRing } from "lucide-react";

export type NotificationDigestRulesBlockVariant = "Matrix" | "Compact";

export interface NotificationDigestRulesBlockProps {
  variant?: NotificationDigestRulesBlockVariant;
  className?: string;
}

const EVENTS = ["Deployment Failed", "New Team Member", "Usage Threshold 85%"];
const CHANNELS = ["Email", "Slack", "In-App"] as const;

export function NotificationDigestRulesBlock({
  variant = "Matrix",
  className = "",
}: NotificationDigestRulesBlockProps) {
  const [prefs, setPrefs] = useState<Record<string, boolean>>({
    "Deployment Failed:Email": true,
    "Deployment Failed:Slack": true,
    "Deployment Failed:In-App": true,
    "New Team Member:In-App": true,
    "Usage Threshold 85%:Email": true,
    "Usage Threshold 85%:Slack": true,
  });

  const toggle = (key: string) => {
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center gap-2 pb-4 text-xs font-semibold">
        <BellRing className="h-4 w-4 text-indigo-500" />
        <span>Notification Routing Rules ({variant})</span>
      </div>

      <table className="w-full text-left text-xs">
        <thead>
          <tr className="border-b border-zinc-200 text-zinc-500 dark:border-zinc-800">
            <th className="py-2 font-medium">Event</th>
            {CHANNELS.map((c) => (
              <th key={c} className="py-2 text-center font-medium">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
          {EVENTS.map((ev) => (
            <tr key={ev}>
              <td className="py-2.5 font-medium">{ev}</td>
              {CHANNELS.map((ch) => {
                const key = `${ev}:${ch}`;
                const on = Boolean(prefs[key]);
                return (
                  <td key={ch} className="py-2.5 text-center">
                    <button
                      type="button"
                      aria-label={`${ev} via ${ch}`}
                      aria-pressed={on}
                      onClick={() => toggle(key)}
                      className={`h-5 w-9 rounded-full p-0.5 transition ${
                        on ? "bg-indigo-600" : "bg-zinc-300 dark:bg-zinc-700"
                      }`}
                    >
                      <span
                        className={`block h-4 w-4 rounded-full bg-white transition ${
                          on ? "translate-x-4" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
