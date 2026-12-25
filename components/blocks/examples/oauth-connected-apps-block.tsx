"use client"
import * as React from "react"

export default function OauthConnectedAppsBlock({ variant = "Default" }: { variant?: string }) {
  const [apps, setApps] = React.useState([
    { id: "gh", name: "GitHub Sync", scope: "repo, read:org" },
    { id: "vs", name: "VS Code MCP", scope: "registry:read" },
  ])
  return (
    <section data-variant={variant} className="mx-auto w-full max-w-2xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-3">
      <h2 className="text-base font-semibold">Connected OAuth Apps</h2>
      <div className="divide-y divide-zinc-200 dark:divide-zinc-800 text-xs">
        {apps.map((a) => (
          <div key={a.id} className="flex items-center justify-between py-3">
            <div><div className="font-semibold">{a.name}</div><div className="font-mono text-zinc-500">{a.scope}</div></div>
            <button type="button" onClick={() => setApps((p) => p.filter((x) => x.id !== a.id))} className="rounded-lg border border-rose-500/30 px-2.5 py-1 text-[11px] text-rose-500">Disconnect</button>
          </div>
        ))}
      </div>
    </section>
  )
}
