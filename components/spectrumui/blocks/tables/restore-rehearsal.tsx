"use client"

import * as React from "react"

export interface RestoreSnapshot {
  id: string
  label: string
  capturedAt: string
}

export interface RestoreCheck {
  id: string
  label: string
  passed: boolean
  detail: string
}

export interface RestoreRehearsalProps {
  snapshots: RestoreSnapshot[]
  targets: { id: string; label: string }[]
  /** Run verification in the selected isolated environment. */
  run: (request: { snapshotId: string; targetId: string; signal: AbortSignal }) => Promise<RestoreCheck[]>
}

type Outcome =
  | { state: "running" }
  | { state: "complete"; checks: RestoreCheck[] }
  | { state: "error" }

export function RestoreRehearsal({ snapshots, targets, run }: RestoreRehearsalProps) {
  const headingId = React.useId()
  const [snapshotId, setSnapshotId] = React.useState("")
  const [targetId, setTargetId] = React.useState("")
  const [outcome, setOutcome] = React.useState<Outcome>()
  const runRef = React.useRef<AbortController | null>(null)
  const snapshot = snapshots.find(item => item.id === snapshotId)
  const target = targets.find(item => item.id === targetId)
  const running = outcome?.state === "running"
  React.useEffect(() => () => runRef.current?.abort(), [])

  async function start(event: React.FormEvent) {
    event.preventDefault()
    if (!snapshot || !target || runRef.current) return
    const controller = new AbortController()
    runRef.current = controller
    setOutcome({ state: "running" })
    try {
      const checks = await run({ snapshotId: snapshot.id, targetId: target.id, signal: controller.signal })
      if (!controller.signal.aborted) setOutcome({ state: "complete", checks })
    } catch {
      if (!controller.signal.aborted) setOutcome({ state: "error" })
    } finally {
      if (runRef.current === controller) runRef.current = null
    }
  }

  function cancel() {
    runRef.current?.abort()
    runRef.current = null
    setOutcome(undefined)
  }

  return (
    <section aria-labelledby={headingId} className="w-full min-w-0 rounded-xl border border-border bg-background p-4 text-foreground sm:p-6">
      <h2 id={headingId} className="text-lg font-semibold">Restore rehearsal</h2>
      <p className="mt-1 text-sm text-muted-foreground">Verify a snapshot in an isolated environment.</p>
      <form onSubmit={start} className="mt-5 space-y-4">
        <fieldset disabled={running} className="grid min-w-0 gap-3 sm:grid-cols-2">
          <legend className="sr-only">Rehearsal configuration</legend>
          <label className="grid min-w-0 gap-1 text-sm">
            Backup snapshot
            <select required className="min-w-0 rounded-md border border-border bg-background p-2" value={snapshot?.id ?? ""} onChange={event => { setSnapshotId(event.target.value); setOutcome(undefined) }}>
              <option value="">Choose a snapshot</option>
              {snapshots.map(item => <option key={item.id} value={item.id}>{item.label} · {item.capturedAt}</option>)}
            </select>
          </label>
          <label className="grid min-w-0 gap-1 text-sm">
            Isolated environment
            <select required className="min-w-0 rounded-md border border-border bg-background p-2" value={target?.id ?? ""} onChange={event => { setTargetId(event.target.value); setOutcome(undefined) }}>
              <option value="">Choose an environment</option>
              {targets.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
            </select>
          </label>
        </fieldset>
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <button type="submit" disabled={!snapshot || !target || running} className="rounded-md bg-primary px-3 py-2 text-primary-foreground focus-visible:outline-2 disabled:opacity-50">Run rehearsal</button>
          {running && <button type="button" onClick={cancel} className="rounded-md border border-border px-3 py-2 focus-visible:outline-2">Cancel</button>}
          <span role="status">
            {running && "Verification running"}
            {outcome?.state === "error" && "Unable to run verification. Try again."}
            {outcome?.state === "complete" && (
              outcome.checks.length
                ? `${outcome.checks.filter(check => check.passed).length} of ${outcome.checks.length} checks passed`
                : "No checks were returned"
            )}
          </span>
        </div>
      </form>
      {outcome?.state === "complete" && outcome.checks.length > 0 && (
        <ul aria-label="Verification results" className="mt-5 divide-y divide-border border-t border-border">
          {outcome.checks.map(check => (
            <li key={check.id} className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1 py-3 text-sm">
              <div className="min-w-0 flex-1 break-words">
                <p className="font-medium">{check.label}</p>
                <p className="text-muted-foreground">{check.detail}</p>
              </div>
              <span className="rounded border border-border px-2 py-0.5">{check.passed ? "Passed" : "Failed"}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
