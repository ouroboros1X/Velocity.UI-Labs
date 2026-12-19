"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(-1)
  const items = ["C", "D", "E", "G", "A"]

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold tracking-tight">Tonal pad</h2>
        <span>{v === -1 ? "Select a key" : v === -2 ? "Audio unavailable" : items[v] + "4"}</span>
      </div>
      <div className="flex mt-6 gap-2">
        {items.map((s, i) => (
          <button
            key={s}
            className="flex-1 rounded-xl py-14 bg-violet-100 text-violet-900 aria-pressed:bg-violet-700 aria-pressed:text-white"
            aria-pressed={v === i}
            onClick={() => {
              try {
                const a = new AudioContext(),
                  o = a.createOscillator(),
                  g = a.createGain()
                o.frequency.value = [262, 294, 330, 392, 440][i]
                g.gain.value = 0.09
                g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + 0.5)
                o.connect(g).connect(a.destination)
                o.onended = () => void a.close()
                o.start()
                o.stop(a.currentTime + 0.55)
                set(i)
              } catch {
                set(-2)
              }
            }}
          >
            {s}
          </button>
        ))}
      </div>
    </section>
  )
}
