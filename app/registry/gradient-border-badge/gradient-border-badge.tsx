"use client"

import * as React from "react"

export function GradientBorderBadge() {
  return (
    <span className="inline-flex rounded-full bg-gradient-to-r from-emerald-500 via-sky-500 to-indigo-500 p-[1.5px]">
      <span className="rounded-full bg-white dark:bg-zinc-950 px-3.5 py-1 text-xs font-semibold text-zinc-950 dark:text-zinc-50">
        Velocity UI v2.5
      </span>
    </span>
  )
}
