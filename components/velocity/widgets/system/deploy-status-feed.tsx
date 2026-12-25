"use client"

import * as React from "react"
import { RotateCw, GitBranch, CheckCircle2 } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, VelocityWidgetBadge, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const DEPLOYS = [
  { id: "d1", branch: "main", sha: "918c3d3", status: "Ready", time: "2m ago", duration: "38s" },
  { id: "d2", branch: "feat/widgets", sha: "a8e41f0", status: "Ready", time: "19m ago", duration: "41s" },
  { id: "d3", branch: "main", sha: "4e91b4f", status: "Ready", time: "1h ago", duration: "36s" },
]

export interface DeployStatusFeedProps {
  surface?: VelocityWidgetSurface
  project?: string
  className?: string
}

export function DeployStatusFeed({
  surface = "obsidian",
  project = "velocity-ui-labs",
  className,
}: DeployStatusFeedProps) {
  const [branch, setBranch] = React.useState<"all" | "main">("all")
  const [deploying, setDeploying] = React.useState(false)

  const list = branch === "all" ? DEPLOYS : DEPLOYS.filter((d) => d.branch === "main")

  const triggerDeploy = () => {
    setDeploying(true)
    window.setTimeout(() => setDeploying(false), 1200)
  }

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="truncate text-xs font-bold">{project}</span>
          <VelocityWidgetBadge className="text-emerald-500">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {deploying ? "Building" : "Healthy"}
          </VelocityWidgetBadge>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setBranch((b) => (b === "all" ? "main" : "all"))}
            className="rounded-full border border-black/[0.08] dark:border-white/[0.1] px-2.5 py-0.5 font-mono text-[10px]"
          >
            {branch === "all" ? "All branches" : "main only"}
          </button>
          <VelocityWidgetAction aria-label="Trigger redeploy" onClick={triggerDeploy} className="h-7 w-7">
            <RotateCw className={cn("h-3.5 w-3.5", deploying && "animate-spin text-emerald-500")} />
          </VelocityWidgetAction>
        </div>
      </div>

      <div className="my-auto space-y-1.5 pt-1">
        {list.map((d) => (
          <div
            key={d.id}
            className="flex items-center justify-between rounded-xl border border-black/[0.06] dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.03] px-3 py-2 text-xs"
          >
            <div className="flex items-center gap-2 min-w-0">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
              <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold">
                <GitBranch className="h-3 w-3 text-zinc-400" />
                {d.branch}
              </span>
              <span className="font-mono text-[10px] text-zinc-400">{d.sha}</span>
            </div>
            <div className="font-mono text-[10px] text-zinc-500">
              {d.duration} · {d.time}
            </div>
          </div>
        ))}
      </div>
    </VelocityWidget>
  )
}
