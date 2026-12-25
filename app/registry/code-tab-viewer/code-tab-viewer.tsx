"use client"
import * as React from "react"

const FILES = {
  "app.tsx": `import { Button } from "@/components/velocity/button"\nexport default () => <Button>Ship</Button>`,
  "cli.sh": `npx velocity-ui@latest add button`,
}

export function CodeTabViewer() {
  const [tab, setTab] = React.useState<keyof typeof FILES>("app.tsx")
  return (
    <div className="w-full max-w-md overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-xs text-zinc-950 dark:text-zinc-50">
      <div className="flex border-b border-zinc-200 dark:border-zinc-800 px-3 pt-2 gap-2">
        {(Object.keys(FILES) as Array<keyof typeof FILES>).map((k) => (
          <button key={k} type="button" onClick={() => setTab(k)} className={`border-b-2 pb-2 font-mono ${tab === k ? "border-emerald-500 font-semibold" : "border-transparent text-zinc-500"}`}>{k}</button>
        ))}
      </div>
      <pre className="p-4 font-mono text-[11px] text-zinc-600 dark:text-zinc-300 overflow-x-auto">{FILES[tab]}</pre>
    </div>
  )
}
