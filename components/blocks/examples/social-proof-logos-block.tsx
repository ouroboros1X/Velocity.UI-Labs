"use client"

import * as React from "react"

const LOGOS = ["Northstar", "Helios AI", "Kinetix", "Orbital", "VectorDB", "Apex Cloud"]

export default function SocialProofLogosBlock({ variant = "Default" }: { variant?: string }) {
  const [active, setActive] = React.useState(LOGOS[0])

  return (
    <section data-variant={variant} className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 sm:p-8 text-center text-zinc-950 dark:text-zinc-50 space-y-5">
      <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">Trusted by teams shipping with {active}</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
        {LOGOS.map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => setActive(name)}
            className={`rounded-2xl border py-3 text-xs font-semibold transition ${
              active === name ? "border-emerald-500 bg-emerald-500/5" : "border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
            }`}
          >
            {name}
          </button>
        ))}
      </div>
    </section>
  )
}
