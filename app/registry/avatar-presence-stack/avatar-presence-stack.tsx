"use client"

import * as React from "react"

const USERS = [
  { initials: "VD", name: "Vinayak D.", online: true },
  { initials: "AK", name: "Ananya K.", online: true },
  { initials: "MR", name: "Maya R.", online: false },
  { initials: "JL", name: "Jonas L.", online: true },
]

export function AvatarPresenceStack() {
  const [selected, setSelected] = React.useState(USERS[0].name)

  return (
    <div className="flex flex-col items-center gap-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-5 py-4 text-zinc-950 dark:text-zinc-50">
      <div className="flex -space-x-2.5">
        {USERS.map((u) => (
          <button
            key={u.initials}
            type="button"
            onClick={() => setSelected(u.name)}
            aria-label={u.name}
            className="relative flex h-9 w-9 items-center justify-center rounded-full border-2 border-white dark:border-zinc-950 bg-zinc-100 dark:bg-zinc-800 text-xs font-bold hover:z-10 transition"
          >
            {u.initials}
            <span className={`absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white dark:border-zinc-950 ${u.online ? "bg-emerald-500" : "bg-zinc-400"}`} />
          </button>
        ))}
        <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white dark:border-zinc-950 bg-zinc-900 dark:bg-zinc-100 text-[11px] font-semibold text-white dark:text-zinc-900">
          +4
        </span>
      </div>
      <span className="text-[11px] text-zinc-500">Selected: {selected}</span>
    </div>
  )
}
