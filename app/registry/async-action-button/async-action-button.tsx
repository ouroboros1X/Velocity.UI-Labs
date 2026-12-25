"use client"
import * as React from "react"
import { Check, Loader2 } from "lucide-react"
export function AsyncActionButton() {
  const [state, setState] = React.useState<"idle" | "loading" | "done">("idle")
  const run = () => {
    setState("loading")
    setTimeout(() => setState("done"), 800)
  }
  return (
    <button type="button" onClick={run} className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 dark:bg-zinc-100 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-900">
      {state === "loading" && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
      {state === "done" && <Check className="h-3.5 w-3.5 text-emerald-400 dark:text-emerald-600" />}
      {state === "idle" ? "Save Changes" : state === "loading" ? "Saving..." : "Saved"}
    </button>
  )
}
