"use client"
import * as React from "react"
export function ShimmerCardSurface() {
  return (
    <div className="relative w-full max-w-xs overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 text-zinc-950 dark:text-zinc-50">
      <div className="text-sm font-semibold">Velocity Shimmer</div>
      <p className="mt-1 text-xs text-zinc-500">Subtle surface highlight for featured cards.</p>
    </div>
  )
}
