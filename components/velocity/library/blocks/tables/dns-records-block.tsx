"use client"

import * as React from "react"
import { Plus, Trash2 } from "lucide-react"

export type DnsRecordsBlockVariant = "Zone" | "Compact"

export interface DnsRecordsBlockProps {
  variant?: DnsRecordsBlockVariant
  className?: string
}

interface DnsRecord {
  id: string
  type: "A" | "CNAME" | "MX" | "TXT"
  host: string
  value: string
  ttl: string
}

const INITIAL: DnsRecord[] = [
  { id: "1", type: "A", host: "@", value: "76.76.21.21", ttl: "Auto" },
  { id: "2", type: "CNAME", host: "www", value: "cname.velocity.ui", ttl: "300s" },
  { id: "3", type: "TXT", host: "_dmarc", value: "v=DMARC1; p=none", ttl: "3600s" },
]

/** Interactive DNS Zone Editor supporting record creation, type badges and row removal. */
export function DnsRecordsBlock({ variant = "Zone", className }: DnsRecordsBlockProps) {
  const [records, setRecords] = React.useState<DnsRecord[]>(INITIAL)
  const [host, setHost] = React.useState("")
  const [value, setValue] = React.useState("")
  const [type, setType] = React.useState<DnsRecord["type"]>("CNAME")

  const addRecord = (e: React.FormEvent) => {
    e.preventDefault()
    if (!host.trim() || !value.trim()) return
    setRecords((prev) => [...prev, { id: String(Date.now()), type, host: host.trim(), value: value.trim(), ttl: "300s" }])
    setHost("")
    setValue("")
  }

  return (
    <section
      className={[
        "w-full overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 px-4 py-3 dark:border-neutral-800">
        <div>
          <h3 className="text-xs font-bold text-neutral-900 dark:text-neutral-100">DNS Zone · velocity.ui</h3>
          <p className="text-[11px] text-neutral-500">{records.length} active records · {variant}</p>
        </div>
      </div>

      {variant === "Zone" ? (
        <form onSubmit={addRecord} className="flex flex-wrap items-center gap-2 border-b border-neutral-200 bg-neutral-50/70 px-4 py-2.5 dark:border-neutral-800 dark:bg-neutral-900/50">
          <select
            value={type}
            onChange={(e) => setType(e.target.value as DnsRecord["type"])}
            className="rounded-lg border border-neutral-200 bg-white px-2 py-1.5 text-xs font-mono dark:border-neutral-800 dark:bg-neutral-950"
          >
            <option>A</option>
            <option>CNAME</option>
            <option>MX</option>
            <option>TXT</option>
          </select>
          <input
            value={host}
            onChange={(e) => setHost(e.target.value)}
            placeholder="host (e.g. docs)"
            className="w-28 rounded-lg border border-neutral-200 bg-white px-2.5 py-1.5 text-xs outline-none dark:border-neutral-800 dark:bg-neutral-950"
          />
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="target value"
            className="min-w-36 flex-1 rounded-lg border border-neutral-200 bg-white px-2.5 py-1.5 text-xs outline-none dark:border-neutral-800 dark:bg-neutral-950"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1 rounded-lg bg-neutral-900 px-3 py-1.5 text-xs font-semibold text-white dark:bg-neutral-100 dark:text-neutral-900"
          >
            <Plus className="size-3.5" />
            Add
          </button>
        </form>
      ) : null}

      <div className="divide-y divide-neutral-200 dark:divide-neutral-800">
        {records.map((r) => (
          <div key={r.id} className="grid grid-cols-[64px_90px_1fr_54px_28px] items-center gap-2 px-4 py-2.5 text-xs">
            <span className="rounded bg-sky-500/10 px-2 py-0.5 text-center font-mono text-[10px] font-bold text-sky-600 dark:text-sky-300">
              {r.type}
            </span>
            <span className="truncate font-mono font-medium">{r.host}</span>
            <span className="truncate font-mono text-neutral-500">{r.value}</span>
            <span className="font-mono text-[10px] text-neutral-400">{r.ttl}</span>
            <button
              type="button"
              aria-label={`Remove ${r.host}`}
              onClick={() => setRecords((prev) => prev.filter((x) => x.id !== r.id))}
              className="text-neutral-400 hover:text-rose-500"
            >
              <Trash2 className="size-3.5" />
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}
