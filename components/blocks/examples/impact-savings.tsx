"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [hours, set] = useState(6)
  const [team, resize] = useState(8)
  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest opacity-70">The automation dividend</p>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl my-5">Get your time back.</h2>
          <label>
            People · {team}
            <input
              className="block w-full my-3"
              type="range"
              min="1"
              max="80"
              value={team}
              onChange={(e) => resize(+e.target.value)}
            />
          </label>
          <label>
            Hours saved per week · {hours}
            <input
              className="block w-full mt-3"
              type="range"
              min="1"
              max="20"
              value={hours}
              onChange={(e) => set(+e.target.value)}
            />
          </label>
        </div>
        <div className="grid content-center rounded-2xl bg-indigo-600 p-7 text-white">
          <strong className="text-3xl font-semibold tracking-tight sm:text-5xl">{team * hours * 48}</strong>
          <p>hours saved in 48 weeks</p>
          <hr className="my-5" />
          <p>${team * hours * 48 * 35} at $35 per hour</p>
        </div>
      </div>
    </section>
  )
}
