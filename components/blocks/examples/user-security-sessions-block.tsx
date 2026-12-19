"use client"

import * as React from "react"
import { Laptop, Smartphone, ShieldAlert } from "lucide-react"

const INITIAL_SESSIONS = [
  { id: "s1", device: "MacBook Pro · Chrome", location: "San Francisco, US", ip: "192.168.1.14", current: true, mobile: false },
  { id: "s2", device: "iPhone 16 Pro · Safari", location: "San Francisco, US", ip: "172.16.4.88", current: false, mobile: true },
  { id: "s3", device: "Linux Workstation · Firefox", location: "London, UK", ip: "10.24.8.102", current: false, mobile: false },
]

export default function UserSecuritySessionsBlock({ variant = "Default" }: { variant?: string }) {
  const [sessions, setSessions] = React.useState(INITIAL_SESSIONS)

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 text-zinc-950 dark:text-zinc-50"
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-bold">Active Sessions</h2>
          <p className="text-xs text-zinc-500">Manage devices currently signed in to your workspace.</p>
        </div>
        <ShieldAlert className="w-4 h-4 text-zinc-400" />
      </div>
      <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
        {sessions.map((s) => (
          <li key={s.id} className="flex items-center justify-between gap-3 py-3">
            <div className="flex items-center gap-3 min-w-0">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-900">
                {s.mobile ? <Smartphone className="w-4 h-4" /> : <Laptop className="w-4 h-4" />}
              </span>
              <div className="min-w-0">
                <div className="text-xs font-semibold truncate">
                  {s.device} {s.current && <span className="text-emerald-500">(Current)</span>}
                </div>
                <div className="text-[11px] text-zinc-500">
                  {s.location} · {s.ip}
                </div>
              </div>
            </div>
            {!s.current && (
              <button
                type="button"
                onClick={() => setSessions((prev) => prev.filter((x) => x.id !== s.id))}
                className="rounded-lg border border-zinc-200 dark:border-zinc-700 px-2.5 py-1 text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-500/10"
              >
                Revoke
              </button>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
