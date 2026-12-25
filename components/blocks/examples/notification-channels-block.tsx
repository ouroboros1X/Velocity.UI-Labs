"use client"

import * as React from "react"

export default function NotificationChannelsBlock({ variant = "Default" }: { variant?: string }) {
  const [channels, setChannels] = React.useState({ email: true, slack: true, webhook: false })

  return (
    <section data-variant={variant} className="mx-auto w-full max-w-xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-3">
      <h2 className="text-base font-semibold">Alert Notification Channels</h2>
      {(["email", "slack", "webhook"] as const).map((k) => (
        <div key={k} className="flex items-center justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 px-4 py-2.5 text-xs">
          <span className="capitalize font-medium">{k} Alerts</span>
          <button
            type="button"
            onClick={() => setChannels((c) => ({ ...c, [k]: !c[k] }))}
            className={`rounded-full px-3 py-1 text-[11px] font-semibold ${channels[k] ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" : "bg-zinc-200 dark:bg-zinc-800 text-zinc-500"}`}
          >
            {channels[k] ? "On" : "Off"}
          </button>
        </div>
      ))}
    </section>
  )
}
