"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [n, set] = useState("Ali"),
    [msg, edit] = useState("Thanks for pairing with me!")
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">Peer Kudos</h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-amber-700 dark:text-amber-300">
          people
        </span>
      </header>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="grid gap-2">
          <select
            aria-label="Recipient"
            value={n}
            onChange={(e) => set(e.target.value)}
          >
            {["Ali", "Eve", "Zed"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
          <textarea
            aria-label="Message"
            className="rounded-xl border p-3"
            maxLength={160}
            value={msg}
            onChange={(e) => edit(e.target.value)}
          />
          {msg.length}/160
        </div>
        <div className="rounded-xl bg-indigo-700 p-6 text-white">
          <p className="text-3xl font-semibold">★ {n}</p>
          <p className="break-words">{msg}</p>
        </div>
      </div>
    </section>
  )
}
