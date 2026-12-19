"use client"

import * as React from "react"

export interface UserPersonaBadgeProps {
  name?: string
  role?: string
  status?: "online" | "busy" | "offline"
  initials?: string
  className?: string
}

const STATUS_DOT = {
  online: "bg-emerald-500",
  busy: "bg-amber-500",
  offline: "bg-zinc-400",
}

export function UserPersonaBadge({
  name = "Maya Lin",
  role = "Design Systems Lead",
  status = "online",
  initials = "ML",
  className = "",
}: UserPersonaBadgeProps) {
  const [following, setFollowing] = React.useState(false)

  return (
    <div className={`inline-flex items-center gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2.5 shadow-sm ${className}`}>
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-zinc-900 dark:bg-zinc-100 text-xs font-bold text-white dark:text-zinc-900">
        {initials}
        <span
          className={`absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full ring-2 ring-white dark:ring-zinc-950 ${STATUS_DOT[status]}`}
          aria-label={status}
        />
      </div>
      <div className="min-w-0 pr-2">
        <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 truncate">{name}</div>
        <div className="text-xs text-zinc-500 dark:text-zinc-400 truncate">{role}</div>
      </div>
      <button
        type="button"
        onClick={() => setFollowing((f) => !f)}
        className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
          following
            ? "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
            : "bg-emerald-600 text-white hover:bg-emerald-500"
        }`}
      >
        {following ? "Following" : "Follow"}
      </button>
    </div>
  )
}
