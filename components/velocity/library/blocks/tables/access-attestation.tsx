"use client"

import * as React from "react"

export interface AccessGrant {
  id: string
  principal: string
  resource: string
  role: string
  reason: string
}

export interface AccessDecision {
  grantId: string
  disposition: "retain" | "remove"
  note: string
}

export interface AccessAttestationProps {
  grants: AccessGrant[]
  onSubmit: (decisions: AccessDecision[]) => Promise<void>
}

export function AccessAttestation({ grants, onSubmit }: AccessAttestationProps) {
  const headingId = React.useId()
  const formId = React.useId()
  const [draft, setDraft] = React.useState<Record<string, AccessDecision>>({})
  const [result, setResult] = React.useState<"pending" | "saved" | "failed">()
  const busy = React.useRef(false)
  const decisions = grants.flatMap(grant => Object.hasOwn(draft, grant.id) ? [draft[grant.id]] : [])
  const ready = grants.length > 0 && decisions.length === grants.length &&
    decisions.every(decision => decision.disposition === "retain" || decision.note.trim())

  function update(decision: AccessDecision) {
    setDraft(previous => ({ ...previous, [decision.grantId]: decision }))
    setResult(undefined)
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    if (!ready || busy.current || result === "saved") return
    busy.current = true
    setResult("pending")
    try {
      await onSubmit(decisions.map(decision => ({ ...decision, note: decision.note.trim() })))
      setResult("saved")
    } catch {
      setResult("failed")
    } finally {
      busy.current = false
    }
  }

  return (
    <section aria-labelledby={headingId} className="w-full min-w-0 rounded-xl border border-border bg-background text-foreground">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border p-4">
        <h2 id={headingId} className="text-lg font-semibold">Access attestation</h2>
        <p className="text-sm text-muted-foreground">{decisions.length} of {grants.length} reviewed</p>
      </div>
      <form onSubmit={submit}>
        {grants.length === 0 && <p className="p-4 text-sm text-muted-foreground">No grants to review.</p>}
        <ul className="divide-y divide-border">
          {grants.map((grant, index) => {
            const decision = Object.hasOwn(draft, grant.id) ? draft[grant.id] : undefined
            const name = `${formId}-${index}`
            return (
              <li key={grant.id} className="grid gap-3 p-4 text-sm sm:grid-cols-2">
                <div className="min-w-0 break-words">
                  <p className="font-medium">{grant.principal}</p>
                  <p>{grant.role} · {grant.resource}</p>
                  <p className="mt-1 text-muted-foreground">{grant.reason}</p>
                </div>
                <fieldset disabled={result === "pending" || result === "saved"} className="min-w-0">
                  <legend className="sr-only">Decision for {grant.principal} on {grant.resource}</legend>
                  <div className="flex flex-wrap gap-3">
                    {(["retain", "remove"] as const).map(disposition => (
                      <label key={disposition} className="flex cursor-pointer items-center gap-2 rounded-md border border-border px-2 py-1.5">
                        <input type="radio" name={name} checked={decision?.disposition === disposition} onChange={() => update({ grantId: grant.id, disposition, note: decision?.note ?? "" })} />
                        {disposition === "retain" ? "Retain access" : "Remove access"}
                      </label>
                    ))}
                  </div>
                  {decision?.disposition === "remove" && (
                    <label className="mt-2 grid gap-1">
                      Removal reason
                      <textarea required rows={2} value={decision.note} onChange={event => update({ ...decision, note: event.target.value })} className="w-full rounded-md border border-border bg-background p-2" />
                    </label>
                  )}
                </fieldset>
              </li>
            )
          })}
        </ul>
        <div className="flex flex-wrap items-center gap-3 border-t border-border p-4 text-sm">
          <button type="submit" disabled={!ready || result === "pending" || result === "saved"} className="rounded-md bg-primary px-3 py-2 text-primary-foreground focus-visible:outline-2 disabled:opacity-50">Submit review</button>
          <span role="status">
            {result === "pending" && "Submitting decisions"}
            {result === "saved" && "Review submitted"}
            {result === "failed" && "Review could not be submitted. Try again."}
          </span>
        </div>
      </form>
    </section>
  )
}
