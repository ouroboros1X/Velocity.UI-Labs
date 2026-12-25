"use client"

import * as React from "react"

const REGIONS = [
  { region: "North America", share: 48 },
  { region: "Europe", share: 31 },
  { region: "Asia Pacific", share: 21 },
]

export default function TrafficGeoDistributionBlock({ variant = "Default" }: { variant?: string }) {
  const [selected, setSelected] = React.useState(REGIONS[0].region)

  return (
    <section data-variant={variant} className="mx-auto w-full max-w-2xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold">Traffic by Region</h2>
        <span className="text-xs text-zinc-500">{selected}</span>
      </div>
      <div className="space-y-3 text-xs">
        {REGIONS.map((r) => (
          <button key={r.region} type="button" onClick={() => setSelected(r.region)} className="block w-full text-left space-y-1">
            <div className="flex justify-between"><span>{r.region}</span><span className="font-mono">{r.share}%</span></div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
              <div className="h-full bg-sky-500" style={{ width: `${r.share}%` }} />
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}
