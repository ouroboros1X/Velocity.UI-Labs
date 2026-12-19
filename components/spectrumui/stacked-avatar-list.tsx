"use client"

import * as React from "react"

export interface MemberRow {
  name: string
  role: string
  status: "Active" | "Invited"
  initials: string
}

export interface StackedAvatarListProps {
  members?: MemberRow[]
  className?: string
}

const DEFAULT_MEMBERS: MemberRow[] = [
  { name: "Elena Rostova", role: "Principal Engineer", status: "Active", initials: "ER" },
  { name: "Marcus Vance", role: "Product Designer", status: "Active", initials: "MV" },
  { name: "Sora Takahashi", role: "Frontend Architect", status: "Invited", initials: "ST" },
]

export function StackedAvatarList({
  members = DEFAULT_MEMBERS,
  className = "",
}: StackedAvatarListProps) {
  return (
    <ul className={`w-full max-w-sm divide-y divide-zinc-200 dark:divide-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-sm ${className}`}>
      {members.map((m) => (
        <li key={m.name} className="flex items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800 text-xs font-semibold text-zinc-800 dark:text-zinc-200">
              {m.initials}
            </span>
            <div className="min-w-0">
              <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">{m.name}</div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400 truncate">{m.role}</div>
            </div>
          </div>
          <span
            className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium ${
              m.status === "Active"
                ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
            }`}
          >
            {m.status}
          </span>
        </li>
      ))}
    </ul>
  )
}
