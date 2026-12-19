"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [path, set] = useState(["Rae"])
  const tree: Record<string, string[]> = {
    Rae: ["Cal", "Nova"],
    Cal: ["Jas", "Anya"],
    Nova: ["Milo", "Eden"],
  }
  const who = path[path.length - 1]
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">Org Explorer</h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-300">
          people
        </span>
      </header>
      <div className="flex flex-wrap items-center gap-2">
        {path.map((n, i) => (
          <button key={n} onClick={() => set(path.slice(0, i + 1))}>
            {n} /
          </button>
        ))}
      </div>
      <div className="py-5 text-center">
        <b className="text-3xl font-semibold">{who}</b>
        <p>{tree[who]?.length ?? 0} direct reports</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {tree[who]?.map((n) => (
          <button
            className="bg-emerald-600 text-white"
            key={n}
            onClick={() => set([...path, n])}
          >
            {n}
          </button>
        ))}
      </div>
    </section>
  )
}
