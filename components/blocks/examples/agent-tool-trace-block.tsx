"use client"

import * as React from "react"
import { CheckCircle2, ChevronDown, Terminal } from "lucide-react"

const STEPS = [
  { id: "s1", tool: "search_components", ms: "18ms", payload: '{ "query": "pricing calculator", "limit": 5 }' },
  { id: "s2", tool: "get_component", ms: "12ms", payload: '{ "slug": "usage-tier-calculator-block" }' },
  { id: "s3", tool: "get_install_plan", ms: "9ms", payload: '{ "cmd": "npx velocity-ui@latest add usage-tier-calculator-block" }' },
]

export default function AgentToolTraceBlock({ variant = "Default" }: { variant?: string }) {
  const [openId, setOpenId] = React.useState<string | null>("s1")

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-3xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-3"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold">Agent MCP Tool Trace</h2>
        <span className="font-mono text-xs text-emerald-500">3/3 succeeded</span>
      </div>
      <div className="space-y-2">
        {STEPS.map((st) => {
          const isOpen = openId === st.id
          return (
            <div key={st.id} className="rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : st.id)}
                className="flex w-full items-center justify-between px-4 py-2.5 text-xs hover:bg-zinc-50 dark:hover:bg-zinc-900"
              >
                <span className="flex items-center gap-2 font-mono font-semibold">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                  {st.tool}
                </span>
                <span className="flex items-center gap-2 font-mono text-zinc-500">
                  {st.ms}
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </span>
              </button>
              {isOpen && (
                <div className="flex items-center gap-2 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-4 py-2.5 font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
                  <Terminal className="h-3.5 w-3.5 shrink-0" />
                  {st.payload}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
