"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(true)

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <header className="flex flex-wrap items-center justify-between gap-3">
        <b>Poetry · No. 9</b>
        <label>
          <input type="checkbox" checked={v} onChange={(e) => set(e.target.checked)} /> Translation
        </label>
      </header>
      <div className="flex flex-wrap gap-8 font-serif text-3xl py-10">
        <blockquote lang="fr">
          Une fenêtre ouverte,
          <br />
          le soir entre
          <br />
          sans bruit.
        </blockquote>
        {v && (
          <blockquote className="opacity-60">
            An open window,
            <br />
            evening enters
            <br />
            without a sound.
          </blockquote>
        )}
      </div>
    </section>
  )
}
