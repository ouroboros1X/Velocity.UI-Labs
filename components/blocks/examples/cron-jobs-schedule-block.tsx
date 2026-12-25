"use client"
import * as React from "react"

const JOBS = [
  { name: "sync-registry-index", cron: "0 */6 * * *", status: "Active" },
  { name: "prune-preview-cache", cron: "0 2 * * *", status: "Active" },
]

export default function CronJobsScheduleBlock({ variant = "Default" }: { variant?: string }) {
  const [jobs, setJobs] = React.useState(JOBS)
  return (
    <section data-variant={variant} className="mx-auto w-full max-w-3xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-3">
      <h2 className="text-base font-semibold">Scheduled Cron Jobs</h2>
      <div className="divide-y divide-zinc-200 dark:divide-zinc-800 text-xs font-mono">
        {jobs.map((j, i) => (
          <div key={j.name} className="flex items-center justify-between py-3">
            <span>{j.name} <span className="text-zinc-500">({j.cron})</span></span>
            <button type="button" onClick={() => setJobs((p) => p.map((x, idx) => idx === i ? { ...x, status: x.status === "Active" ? "Paused" : "Active" } : x))} className="rounded-full border border-zinc-200 dark:border-zinc-800 px-2.5 py-0.5">
              {j.status}
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}
