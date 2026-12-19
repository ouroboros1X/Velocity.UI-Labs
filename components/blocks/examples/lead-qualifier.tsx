"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState([3, 0])

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <h2 className="text-xl font-semibold tracking-tight">Choose a support plan</h2>
      <div className="grid gap-5 sm:grid-cols-2 my-6">
        <label>
          Seats · {v[0]}
          <input
            type="range"
            min="1"
            className="block w-full"
            value={v[0]}
            onChange={(e) => set([+e.target.value, v[1]])}
          />
        </label>
        <label>
          <input type="checkbox" checked={!!v[1]} onChange={(e) => set([v[0], Number(e.target.checked)])} />{" "}
          Dedicated support
        </label>
      </div>
      <p className="rounded-2xl bg-zinc-100 p-5 dark:bg-zinc-900">
        Recommended ·{" "}
        <b>
          {v[1] || v[0] > 50
            ? "Enterprise consultation"
            : v[0] > 10
              ? "Team onboarding"
              : "Self-service trial"}
        </b>
      </p>
    </section>
  )
}
