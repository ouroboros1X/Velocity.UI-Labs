"use client"

import * as React from "react"

const INITIAL = [
  { id: "s1", device: "Linux · Chrome 131", location: "Bengaluru, IN", current: true },
  { id: "s2", device: "macOS · Safari 18", location: "San Francisco, US", current: false },
]

export default function ActiveSessionsListBlock({ variant = "Default" }: { variant?: string }) {
  const [sessions, setSessions] = React.useState(INITIAL)

  return (
    <section data-variant={variant} className="mx-auto w-full max-w-2xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-3">
      <h2 className="text-base font-semibold">Active Sessions</h2>
      <div className="divide-y divide-zinc-200 dark:divide-zinc-800 text-xs">
        {sessions.map((s) => (
          <div key={s.id} className="flex items-center justify-between py-3">
            <div>
              <div className="font-semibold">{s.device}</div>
              <div className="text-zinc-500">{s.location}</div>
            </div>
            {s.current ? (
              <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] text-emerald-500">Current</span>
            ) : (
              <button type="button" onClick={() => setSessions((p) => p.filter((x) => x.id !== s.id))} className="rounded-lg border border-rose-500/30 px-2.5 py-1 text-[11px] text-rose-500">
                Revoke
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
