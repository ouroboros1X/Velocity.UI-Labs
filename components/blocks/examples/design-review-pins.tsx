"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [pins, set] = useState([[25, 35, ""] as [number, number, string]]),
    [active, pick] = useState(0)
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">
          Design Review Pins
        </h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-sky-700 dark:text-sky-300">
          collaboration
        </span>
      </header>
      <div
        className="relative h-52 rounded-xl bg-indigo-100 p-5 text-indigo-900"
        onClick={(e) => {
          const r = e.currentTarget.getBoundingClientRect()
          set([
            ...pins,
            [
              ((e.clientX - r.left) / r.width) * 100,
              ((e.clientY - r.top) / r.height) * 100,
              "",
            ],
          ])
          pick(pins.length)
        }}
      >
        Click to pin a revision
        <div className="mt-8 h-20 rounded-lg bg-indigo-300" />
        {pins.map(([x, y], i) => (
          <button
            key={i}
            style={{ left: Math.min(x, 80) + "%", top: Math.min(y, 77) + "%" }}
            className="absolute bg-white aria-pressed:ring-2"
            aria-pressed={active === i}
            onClick={(e) => {
              e.stopPropagation()
              pick(i)
            }}
          >
            {i + 1}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b py-3">
        Pin {active + 1}
        <input
          key={active}
          placeholder="Revision"
          defaultValue={pins[active][2] || ""}
          onChange={(e) =>
            set(
              pins.map((p, i) =>
                active === i ? [p[0], p[1], e.target.value] : p,
              ),
            )
          }
          type="text"
        />
      </div>
    </section>
  )
}
