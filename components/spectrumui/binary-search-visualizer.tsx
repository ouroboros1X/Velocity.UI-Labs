"use client"
import * as React from "react"

export function searchSteps(values: number[], target: number) {
  let low = 0, high = values.length - 1
  const steps: { low: number; high: number; mid: number; found: boolean }[] = []
  while (low <= high) {
    const mid = Math.floor((low + high) / 2), found = values[mid] === target
    steps.push({ low, high, mid, found })
    if (found) break
    if (values[mid] < target) low = mid + 1
    else high = mid - 1
  }
  return steps
}
export interface BinarySearchVisualizerProps { values?: number[]; initialTarget?: number; className?: string }
export function BinarySearchVisualizer({ values = [2, 5, 8, 12, 16, 23, 31, 42, 56], initialTarget = 23, className = "" }: BinarySearchVisualizerProps) {
  const sorted = [...values].filter(Number.isFinite).sort((a,b) => a-b)
  const [target, setTarget] = React.useState(String(initialTarget))
  const [step, setStep] = React.useState(0)
  const steps = target.trim() && Number.isFinite(Number(target)) ? searchSteps(sorted, Number(target)) : []
  const index = Math.min(step, Math.max(0, steps.length - 1)), current = steps[index]
  return <section className={`w-full max-w-xl rounded-xl border border-zinc-300 bg-white p-5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}>
    <h3 className="font-semibold">Binary search explorer</h3>
    <label className="mt-3 block text-sm">Target number <input type="number" value={target} onChange={e => { setTarget(e.target.value); setStep(0) }} className="ml-2 w-24 rounded border border-zinc-400 bg-transparent p-1" /></label>
    <div className="my-5 flex flex-wrap gap-2">{sorted.map((v,i) => <div key={i} className={`min-w-9 rounded-lg border p-2 text-center font-mono text-sm ${current?.mid === i ? "border-orange-500 bg-orange-500/20" : current && i >= current.low && i <= current.high ? "border-zinc-400" : "border-zinc-300 opacity-40 dark:border-zinc-700"}`}>{v}</div>)}</div>
    <p aria-live="polite" className="text-sm">{!target.trim() ? "Enter a target." : !current ? "No values to search." : current.found ? `Found at index ${current.mid}.` : `Compare index ${current.mid} (${sorted[current.mid]}). ${sorted[current.mid] < Number(target) ? "Search right." : "Search left."}`}</p>
    <div className="mt-4 flex gap-2">{[["Previous", () => setStep(i => Math.max(0,i-1)), index === 0], ["Next", () => setStep(i => Math.min(steps.length-1,i+1)), index >= steps.length-1], ["Reset", () => setStep(0), false]].map(([label, action, disabled]) => <button key={String(label)} type="button" disabled={Boolean(disabled)} onClick={action as () => void} className="rounded-lg border border-zinc-400 px-3 py-1 text-sm disabled:opacity-40">{String(label)}</button>)}</div>
  </section>
}
