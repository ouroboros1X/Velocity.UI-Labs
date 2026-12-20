"use client"

import * as React from "react"

export interface StatementEntry {
  id: string
  label: string
  date: string
  /** Signed amount in minor currency units, such as cents. */
  amount: number
}

export interface StatementMatchBlockProps {
  statement: StatementEntry[]
  ledger: StatementEntry[]
  currency?: string
  locale?: string
  onMatchesChange?: (matches: Record<string, string>) => void
}

export function StatementMatchBlock({
  statement, ledger, currency = "USD", locale = "en-US", onMatchesChange,
}: StatementMatchBlockProps) {
  const [matches, setMatches] = React.useState<Record<string, string>>({})
  const [activeId, setActiveId] = React.useState(statement[0]?.id)
  const [notice, setNotice] = React.useState("")
  const headingId = React.useId()
  const used = new Set(Object.values(matches))
  const current = statement.find(entry => entry.id === activeId) ?? statement[0]
  const matched = current && matches[current.id]
  const count = statement.filter(entry => matches[entry.id]).length
  const format = new Intl.NumberFormat(locale, { style: "currency", currency })
  const minorUnits = 10 ** (format.resolvedOptions().maximumFractionDigits ?? 2)
  const amount = (value: number) => format.format(value / minorUnits)

  function change(entry?: StatementEntry) {
    if (!current || (entry && (matched || used.has(entry.id) || entry.amount !== current.amount))) return
    const next = { ...matches }
    if (entry) next[current.id] = entry.id
    else delete next[current.id]
    setMatches(next)
    setNotice(entry ? `Matched ${current.label} to ${entry.label}.` : `Removed the match for ${current.label}.`)
    onMatchesChange?.(next)
  }

  return (
    <section aria-labelledby={headingId} className="w-full rounded-xl border border-border bg-background text-foreground">
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-border p-4">
        <h2 id={headingId} className="text-lg font-semibold">Statement reconciliation</h2>
        <p className="text-sm text-muted-foreground">{count} of {statement.length} matched</p>
      </header>
      <div className="grid gap-5 p-4 md:grid-cols-2">
        <fieldset className="min-w-0">
          <legend className="mb-3 text-sm font-semibold">Statement transactions</legend>
          {statement.length === 0 && <p className="text-sm text-muted-foreground">No statement transactions.</p>}
          <div className="grid gap-2">
            {statement.map(entry => (
              <label key={entry.id} className="flex cursor-pointer flex-wrap items-center gap-3 rounded-lg border border-border p-3 text-sm has-[:checked]:border-orange-500">
                <input type="radio" name={headingId} checked={current?.id === entry.id} onChange={() => setActiveId(entry.id)} />
                <span className="min-w-0 flex-1 break-words">{entry.label}<span className="block text-xs text-muted-foreground">{entry.date}</span></span>
                <span>{amount(entry.amount)}{matches[entry.id] && <span className="block text-right text-xs text-muted-foreground">Matched</span>}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="min-w-0">
          <h3 className="mb-3 text-sm font-semibold">Ledger entries</h3>
          {matched ? (
            <div className="rounded-lg border border-border p-3 text-sm">
              <p>Matched to {ledger.find(entry => entry.id === matched)?.label ?? matched}</p>
              <button type="button" onClick={() => change()} className="mt-2 rounded-md border px-3 py-1.5 focus-visible:outline-2">Undo match</button>
            </div>
          ) : ledger.length === 0 ? <p className="text-sm text-muted-foreground">No ledger entries.</p> : (
            <ul className="grid gap-2">
              {ledger.map(entry => {
                const reason = used.has(entry.id) ? "Already matched" : entry.amount !== current?.amount ? "Amount differs" : null
                return (
                  <li key={entry.id} className="flex flex-wrap items-center gap-3 rounded-lg border border-border p-3 text-sm">
                    <span className="min-w-0 flex-1 break-words">{entry.label}<span className="block text-xs text-muted-foreground">{entry.date} · {amount(entry.amount)}</span></span>
                    {reason ? <span className="text-xs text-muted-foreground">{reason}</span> : <button type="button" onClick={() => change(entry)} aria-label={`Match to ${entry.label}`} className="rounded-md border px-3 py-1.5 focus-visible:outline-2">Match</button>}
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </div>
      <p role="status" className="sr-only">{notice}</p>
    </section>
  )
}
