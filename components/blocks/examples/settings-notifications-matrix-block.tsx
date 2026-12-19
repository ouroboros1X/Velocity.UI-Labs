"use client";

import React, { useState } from "react";

interface PrefRow {
  id: string;
  label: string;
  email: boolean;
  push: boolean;
  slack: boolean;
}

export function SettingsNotificationsMatrixBlock({ variant = "Matrix" }: { variant?: string }) {
  const [rows, setRows] = useState<PrefRow[]>([
    { id: "deploys", label: "Production deployments", email: true, push: true, slack: true },
    { id: "reviews", label: "Component PR reviews", email: true, push: false, slack: true },
    { id: "billing", label: "Invoice & usage alerts", email: true, push: true, slack: false },
  ]);

  const toggle = (id: string, ch: "email" | "push" | "slack") =>
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, [ch]: !r[ch] } : r)));

  return (
    <div className="w-full max-w-lg rounded-2xl border border-zinc-200 bg-white p-5 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mb-3">
        <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Notification Channels ({variant})</h3>
        <p className="text-zinc-500">Choose how each workspace event notifies your team</p>
      </div>

      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-zinc-200 text-[11px] text-zinc-500 dark:border-zinc-800">
            <th className="py-2 font-medium">Event</th>
            <th className="py-2 text-center font-medium">Email</th>
            <th className="py-2 text-center font-medium">Push</th>
            <th className="py-2 text-center font-medium">Slack</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
          {rows.map((r) => (
            <tr key={r.id}>
              <td className="py-2.5 font-medium text-zinc-900 dark:text-zinc-100">{r.label}</td>
              {(["email", "push", "slack"] as const).map((ch) => (
                <td key={ch} className="py-2.5 text-center">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={r[ch]}
                    aria-label={`${r.label} ${ch}`}
                    onClick={() => toggle(r.id, ch)}
                    className={`inline-flex h-5 w-9 items-center rounded-full p-0.5 transition ${
                      r[ch] ? "bg-indigo-600" : "bg-zinc-300 dark:bg-zinc-700"
                    }`}
                  >
                    <span
                      className={`h-4 w-4 rounded-full bg-white transition-transform ${
                        r[ch] ? "translate-x-4" : "translate-x-0"
                      }`}
                    />
                  </button>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Demo({ variant = "Matrix" }: { variant?: string }) {
  return <SettingsNotificationsMatrixBlock variant={variant} />;
}

export default Demo;
