"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [mail, set] = useState("")
  const [joined, join] = useState(false)
  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <div className="bg-indigo-950 text-white p-8 rounded-xl text-center">
        <p className="font-mono text-xs uppercase tracking-widest opacity-70">Private beta · Demo</p>
        <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl my-6">
          {joined ? "You’re on the list." : "Meet your new canvas."}
        </h2>
        {joined ? (
          <button className="underline break-all" onClick={() => join(false)}>
            Edit {mail}
          </button>
        ) : (
          <form
            className="flex flex-wrap gap-3 justify-center"
            onSubmit={(e) => {
              e.preventDefault()
              join(true)
            }}
          >
            <input
              aria-label="Email address"
              required
              type="email"
              placeholder="name@example.com"
              value={mail}
              onChange={(e) => set(e.target.value)}
              className="min-w-0 rounded-full bg-white/10 px-4 py-3"
            />
            <button className="rounded-full bg-lime-300 px-6 py-3 text-black">Join waitlist</button>
          </form>
        )}
      </div>
    </section>
  )
}
