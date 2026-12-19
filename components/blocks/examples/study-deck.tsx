"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [deck, set] = useState([
      ["HTML", "Structure"],
      ["CSS", "Presentation"],
      ["JS", "Behavior"],
    ]),
    [flip, show] = useState(false)
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">Study Deck</h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-violet-700 dark:text-violet-300">
          productivity
        </span>
      </header>
      {deck.length ? (
        <>
          <button className="h-36 w-full text-xl" onClick={() => show(!flip)}>
            {deck[0][+flip]}
          </button>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b py-3">
            <button
              onClick={() => {
                set([...deck.slice(1), deck[0]])
                show(false)
              }}
            >
              Later
            </button>
            {deck.length} left
            <button
              className="bg-violet-600 text-white"
              onClick={() => {
                set(deck.slice(1))
                show(false)
              }}
            >
              Learned
            </button>
          </div>
        </>
      ) : (
        <p>Deck complete</p>
      )}
    </section>
  )
}
