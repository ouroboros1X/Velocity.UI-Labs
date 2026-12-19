"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [name, set] = useState("")
  const [msg, status] = useState("Copy invite")
  const invite =
    "Join " + (name.trim() || "me") + " at Daylight and get a free month. https://example.com/join/north"
  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-xs uppercase tracking-widest opacity-70">Member rewards</span>
        <b>Give 30 days · Get 30 days</b>
      </div>
      <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl mt-7">Better together.</h2>
      <input
        className="my-6 w-full border-b bg-transparent py-3"
        placeholder="Your first name"
        aria-label="Your first name"
        value={name}
        onChange={(e) => {
          set(e.target.value)
          status("Copy invite")
        }}
      />
      <blockquote className="rounded-2xl bg-zinc-100 p-5 dark:bg-zinc-900 break-words">{invite}</blockquote>
      <button
        className="rounded-full bg-zinc-950 px-4 py-2 text-sm text-white dark:bg-white dark:text-zinc-950 mt-4"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(invite)
            status("Copied")
          } catch {
            status("Select text above to copy")
          }
        }}
      >
        {msg}
      </button>
    </section>
  )
}
