"use client"
import * as React from "react"

const BUCKETS = [
  { name: "velocity-assets-prod", region: "us-east-1", size: "14.2 GB" },
  { name: "velocity-3d-models", region: "eu-west-1", size: "4.8 GB" },
]

export default function StorageBucketsTableBlock({ variant = "Default" }: { variant?: string }) {
  return (
    <section data-variant={variant} className="mx-auto w-full max-w-3xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-3">
      <h2 className="text-base font-semibold">Object Storage Buckets</h2>
      <div className="divide-y divide-zinc-200 dark:divide-zinc-800 text-xs font-mono">
        {BUCKETS.map((b) => (
          <div key={b.name} className="flex items-center justify-between py-3">
            <span>{b.name}</span>
            <span className="text-zinc-500">{b.region} · {b.size}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
