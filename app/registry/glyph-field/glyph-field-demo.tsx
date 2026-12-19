"use client"

import * as React from "react"
import { GlyphField, type GlyphFieldMode } from "@/components/spectrumui/glyph-field"

const modes: GlyphFieldMode[] = ["orb", "ember", "tiles", "waves", "tide", "liquid"]

export default function GlyphFieldDemo() {
  const [mode, setMode] = React.useState<GlyphFieldMode>("orb")

  return (
    <div className="w-full space-y-3">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {modes.map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`rounded-full px-3 py-1 text-xs font-medium capitalize transition ${
              mode === m
                ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900"
                : "border border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-900"
            }`}
          >
            {m}
          </button>
        ))}
      </div>
      <GlyphField mode={mode} className="h-80 w-full rounded-2xl border border-neutral-800">
        <div className="rounded-xl border border-white/10 bg-black/55 px-5 py-3 text-center backdrop-blur-md">
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-300">Glyph Field · {mode}</p>
          <p className="mt-1 text-xs text-neutral-300">Pointer illuminates ASCII glyphs and shifts light angles</p>
        </div>
      </GlyphField>
    </div>
  )
}
