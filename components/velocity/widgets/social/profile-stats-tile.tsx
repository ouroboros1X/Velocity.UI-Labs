"use client"

import * as React from "react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

export interface ProfileStatsTileProps {
  surface?: VelocityWidgetSurface
  name?: string
  handle?: string
  className?: string
}

export function ProfileStatsTile({
  surface = "obsidian",
  name = "Velocity UI",
  handle = "@velocityui",
  className,
}: ProfileStatsTileProps) {
  const [following, setFollowing] = React.useState(false)
  const followers = 4820 + (following ? 1 : 0)

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-sky-500 text-xs font-black text-zinc-950">
          V
        </div>
        <button
          type="button"
          onClick={() => setFollowing((f) => !f)}
          className={cn(
            "rounded-full px-3 py-1 text-[10px] font-semibold transition",
            following
              ? "border border-emerald-500/40 bg-emerald-500/15 text-emerald-500"
              : "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950",
          )}
        >
          {following ? "Following" : "Follow"}
        </button>
      </div>

      <div className="my-auto">
        <div className="text-sm font-bold">{name}</div>
        <div className="font-mono text-[10px] text-zinc-500">{handle}</div>
      </div>

      <div className="grid grid-cols-3 gap-1 border-t border-black/[0.06] dark:border-white/[0.06] pt-2 text-center font-mono">
        <div>
          <div className="text-xs font-bold">{followers.toLocaleString()}</div>
          <div className="text-[9px] text-zinc-500">Followers</div>
        </div>
        <div>
          <div className="text-xs font-bold">12.4k</div>
          <div className="text-[9px] text-zinc-500">Stars</div>
        </div>
        <div>
          <div className="text-xs font-bold">1,039</div>
          <div className="text-[9px] text-zinc-500">UI Items</div>
        </div>
      </div>
    </VelocityWidget>
  )
}
