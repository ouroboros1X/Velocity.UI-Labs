"use client"

import * as React from "react"
import { GitBranch, MoreHorizontal, GitPullRequest } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"

export interface DeploymentStatusCardProps {
  surface?: VelocityWidgetSurface
  workspace?: string
  domain?: string
  repo?: string
  commitMessage?: string
  className?: string
}

export function DeploymentStatusCard({
  surface = "obsidian",
  workspace = "velocity-ui",
  domain = "velocity-ui-labs.vercel.app",
  repo = "velocity-ui/ui",
  commitMessage = "Merge pull request #42 from velocity-ui/v2-widgets",
  className,
}: DeploymentStatusCardProps) {
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [env, setEnv] = React.useState<"Production" | "Preview">("Production")

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-xs font-bold">{workspace}</span>
            <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[9px] font-semibold text-emerald-500">
              {env}
            </span>
          </div>
          <div className="truncate font-mono text-[10px] text-zinc-500">{domain}</div>
        </div>
        <VelocityWidgetAction
          aria-label="Deployment actions"
          onClick={() => setMenuOpen((o) => !o)}
          className="h-7 w-7"
        >
          <MoreHorizontal className="h-3.5 w-3.5" />
        </VelocityWidgetAction>
      </div>

      {menuOpen ? (
        <div className="my-auto flex items-center gap-2 rounded-2xl border border-black/[0.07] dark:border-white/[0.08] bg-zinc-50/70 dark:bg-white/[0.03] p-2.5 text-xs">
          <button
            type="button"
            onClick={() => { setEnv("Production"); setMenuOpen(false) }}
            className="flex-1 rounded-xl bg-emerald-500 py-1.5 font-semibold text-zinc-950"
          >
            Promote Prod
          </button>
          <button
            type="button"
            onClick={() => { setEnv("Preview"); setMenuOpen(false) }}
            className="flex-1 rounded-xl border border-black/10 dark:border-white/10 py-1.5 font-medium"
          >
            Switch Preview
          </button>
        </div>
      ) : (
        <div className="my-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] dark:border-white/[0.09] bg-zinc-100/80 dark:bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px]">
            <GitPullRequest className="h-3 w-3 text-emerald-500" />
            {repo}
          </div>
          <p className="truncate text-xs font-medium text-zinc-800 dark:text-zinc-200">{commitMessage}</p>
        </div>
      )}

      <div className="flex items-center justify-between text-[10px] text-zinc-500">
        <span>3h ago on</span>
        <span className="inline-flex items-center gap-1 font-mono font-semibold text-zinc-700 dark:text-zinc-300">
          <GitBranch className="h-3 w-3" /> main
        </span>
      </div>
    </VelocityWidget>
  )
}
