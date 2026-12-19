"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState("Meet our new studio.")

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <header className="flex flex-wrap items-center justify-between gap-3">
        <b>Launch announcement</b>
        <span>{140 - v.length} left</span>
      </header>
      <textarea
        aria-label="Announcement"
        className="rounded-2xl bg-zinc-100 p-5 dark:bg-zinc-900 w-full mt-5"
        maxLength={140}
        value={v}
        onChange={(e) => set(e.target.value)}
      />
      <progress className="w-full" max={140} value={v.length} />
      <aside className="mt-5 border-l-4 pl-3 break-words">
        <b>rounded-full border px-4 py-2 text-sm aria-pressed:bg-indigo-600 aria-pressed:text-whitetudio</b>{" "}
        {v}
      </aside>
    </section>
  )
}
